import { Router } from "express";
import {
  createCategory,
  deleteCategory,
  getAllCategories,
  getOneCategory,
  updateCategory,
} from "../controllers/categories.controller.js";

const categoryRouter = Router();

categoryRouter.post("/", createCategory);
categoryRouter.get("/", getAllCategories);
categoryRouter.put("/:id", updateCategory);
categoryRouter.get("/:id", getOneCategory);
categoryRouter.delete("/:id", deleteCategory);

export default categoryRouter;
