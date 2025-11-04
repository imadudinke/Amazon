import { Router } from "express";
import {
  getProductBySearch,
  getTrendAndBestSellerProduct,
} from "../controller/product.controller.js";
const router = Router();
router.get("/", getTrendAndBestSellerProduct);
router.get("/:query", getProductBySearch);

export default router;
