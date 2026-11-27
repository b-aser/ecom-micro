import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";

const app = new Hono();

app.use(
  "/*",
  cors({
    origin: ["http://localhost:3002", "http://localhost:3003"],
    credentials: true,
  }),
);

app.get("/health-status", (c) => {
  return c.json({
    status : "OK",
    uptime: process.uptime(),
    timestamp: Date.now(),
    message: "Product Service is running"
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
