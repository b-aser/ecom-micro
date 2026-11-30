import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { jwtMiddleware, AuthEnv, adminOnly } from "./middleware/authMiddleware.js";

const app = new Hono<AuthEnv>();

app.use(
  "/*",
  cors({
    origin: ["http://localhost:3002", "http://localhost:3003"],
    credentials: true,
  }),
);

app.get("/health-status", (c) => {
  return c.json({
    status: "OK",
    uptime: process.uptime(),
    timestamp: Date.now(),
    message: "Product Service is running",
  });
});

app.get("/test", jwtMiddleware, (c) => {
  const user = c.get("user");
  return c.json({
    message: "Product Service authenticated",
    userId:user.id,
  });
});

serve(
  {
    fetch: app.fetch,
    port: 8003,
  },
  (info) => {
    console.log(`Product Service is running on http://localhost:${info.port}`);
  },
);
