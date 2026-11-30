import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { jwtMiddleware } from "./middleware/authMiddleware.js";

const app = new Hono();

app.get("/health-status", (c) => {
  return c.json({
    status: "OK",
    uptime: process.uptime(),
    timestamp: Date.now(),
    message: "Payment Service is running",
  });
});

app.get("/test", jwtMiddleware, (c) => {
  const user = c.get("user");
  return c.json({
    message: "Payment Service authenticated",
    userId:user.id,
  });
});

const start = async () => {
  try {
    serve(
      {
        fetch: app.fetch,
        port: 8001,
      },
      (info) => {
        console.log(
          `Payment Service is running on http://localhost:${info.port}`,
        );
      },
    );
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

start();
