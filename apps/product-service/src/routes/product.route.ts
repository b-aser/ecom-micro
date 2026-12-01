import { Hono } from "hono";
import { db } from "@repo/product-db";
import { AuthEnv, jwtMiddleware } from "../middleware/authMiddleware.js";
import { createProduct, deleteProduct, getProduct, getProducts, updateProduct } from "../contollers/product.controller.js";

const productRoute = new Hono<AuthEnv>();

productRoute.post("/", createProduct);
productRoute.put("/:id", updateProduct);
productRoute.delete("/:id", deleteProduct);
productRoute.get("/", getProducts);
productRoute.get("/:id", getProduct);

export default productRoute;
