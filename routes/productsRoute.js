import { Router } from "express";
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  getOneProduct,
  getProductsByCategory,
  updateProduct,
} from "../controllers/products.controller.js";

const productsRouter = Router();

productsRouter.post("/", createProduct);
productsRouter.get("/", getAllProducts);
productsRouter.get("/:id", getOneProduct);
productsRouter.put("/:id", updateProduct);
productsRouter.delete("/:id", deleteProduct);
productsRouter.get("/category/:categoryId", getProductsByCategory);

export default productsRouter;
