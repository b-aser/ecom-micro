import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import {
  jwtMiddleware,
  AuthEnv,
  adminOnly,
} from "./middleware/authMiddleware.js";
import productRoute from "./routes/product.route.js";
import catagoryRoute from "./routes/catagory.route.js";
import { error } from "console";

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
    userId: user.id,
  });
});

app.route("/products", productRoute);
app.route("/catagories", catagoryRoute);

app.onError((err, c) => {
  console.log(err);
  console.error((err as any).cause);
  return c.json(
    {
      message: err.message || "Internal Server Error",
      cause: (err as any).cause,
    },
    (err as any).status || 500,
  );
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
