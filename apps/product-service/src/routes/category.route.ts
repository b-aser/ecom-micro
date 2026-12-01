import { Hono } from "hono";
import { AuthEnv, jwtMiddleware } from "../middleware/authMiddleware.js";
import {
  createCategory,
  deleteCategory,
  getCategories,
  updateCategory,
} from "../contollers/category.controller.js";

const catagoryRoute = new Hono<AuthEnv>();

catagoryRoute.post("/", createCategory);
catagoryRoute.put("/:id", updateCategory);
catagoryRoute.delete("/:id", deleteCategory);
catagoryRoute.get("/", getCategories);

export default catagoryRoute;
