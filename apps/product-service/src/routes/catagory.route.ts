import { Hono } from "hono";
import { AuthEnv, jwtMiddleware } from "../middleware/authMiddleware.js";
import {
  createCatagory,
  deleteCatagory,
  getCatagories,
  updateCatagory,
} from "../contollers/catagory.controller.js";

const catagoryRoute = new Hono<AuthEnv>();

catagoryRoute.post("/", createCatagory);
catagoryRoute.put("/:id", updateCatagory);
catagoryRoute.delete("/:id", deleteCatagory);
catagoryRoute.get("/", getCatagories);

export default catagoryRoute;
