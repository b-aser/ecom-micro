import { serve } from "@hono/node-server";
import { Hono } from "hono";

const app = new Hono();

app.get("/health-status", (c) => {
  return c.json({
    status : "OK",
    uptime: process.uptime(),
    timestamp: Date.now(),
    message: "Payment Service is running"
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

start()