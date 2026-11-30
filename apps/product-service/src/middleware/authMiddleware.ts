import { createMiddleware } from "hono/factory";
import { decode, verifyWithJwks } from "hono/jwt";

export interface AuthUser {
  id: string;
  sub: string;
  email: string;
  name?: string;
  role?: string;
  [key: string]: unknown;
}

export type AuthEnv = {
  Variables: {
    user: AuthUser;
  };
};

const JWKS_URL =
  process.env.AUTH_JWKS_URL || "http://localhost:8000/api/auth/jwks";

export const jwtMiddleware = createMiddleware<AuthEnv>(async (c, next) => {
  // 1. Extract Bearer token
  const authHeader = c.req.header("Authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return c.json({ error: "Unauthorized: Missing Bearer token" }, 401);
  }

  const token = authHeader.substring(7).trim();
  if (!token) {
    return c.json({ error: "Unauthorized: Empty token" }, 401);
  }

  // 2. Verify token with JWKS from auth-service
  try {
    const { header } = decode(token);
    const tokenTyp = (header as any)?.typ || "JWT";

    const payload: any = await verifyWithJwks(token, {
      jwks_uri: JWKS_URL,
      allowedAlgorithms: ["EdDSA","ES256"],
      verification: {
        typ: tokenTyp,
      },
    });

    const userData = payload.user || payload;
    const user: AuthUser = {
      ...userData,
      id: userData.id || payload.sub,
      sub: payload.sub || userData.id,
      email: userData.email,
      name: userData.name,
      role: userData.role,
    };

    c.set("user", user);
    await next();
  } catch (error: any) {
    return c.json(
      {
        error: "Unauthorized: Invalid or expired token",
        detail: error?.message || "Token verification failed",
      },
      401
    );
  }
});

// Admin-only middleware
export const adminOnly = createMiddleware<AuthEnv>(async (c, next) => {
  const user = c.get("user");
  if (!user || user.role !== "admin") {
    return c.json({ error: "Forbidden: Admin access required" }, 403);
  }
  await next();
});
