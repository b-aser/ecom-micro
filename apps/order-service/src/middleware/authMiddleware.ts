import type { FastifyReply, FastifyRequest } from "fastify";
import { createRemoteJWKSet, jwtVerify } from "jose";

export interface AuthUser {
  id: string;
  sub: string;
  email: string;
  name?: string;
  role?: string;
  [key: string]: unknown;
}

// Extend FastifyRequest type so request.user is strongly typed across order-service
declare module "fastify" {
  interface FastifyRequest {
    user?: AuthUser;
  }
}

const JWKS_URL =
  process.env.AUTH_JWKS_URL || "http://localhost:8000/api/auth/jwks";

// Remote JWK Set: automatically fetches, verifies, and caches public keys from auth-service
const JWKS = createRemoteJWKSet(new URL(JWKS_URL));

export const jwtMiddleware = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  // 1. Extract Bearer token from Authorization header
  const authHeader = request.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return reply.status(401).send({
      error: "Unauthorized: Missing Bearer token",
    });
  }

  const token = authHeader.substring(7).trim();
  if (!token) {
    return reply.status(401).send({
      error: "Unauthorized: Empty token",
    });
  }

  // 2. Verify token with JWKS from auth-service
  try {
    const { payload } = await jwtVerify(token, JWKS);

    const userData = (payload.user as any) || payload;
    request.user = {
      ...userData,
      id: userData.id || (payload.sub as string),
      sub: (payload.sub as string) || userData.id,
      email: userData.email,
      name: userData.name,
      role: userData.role,
    };
  } catch (error: any) {
    return reply.status(401).send({
      error: "Unauthorized: Invalid or expired token",
      detail: error?.message || "Token verification failed",
    });
  }
};

// Admin-only guard
export const adminOnly = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  if (!request.user || request.user.role !== "admin") {
    return reply.status(403).send({
      error: "Forbidden: Admin access required",
    });
  }
};
