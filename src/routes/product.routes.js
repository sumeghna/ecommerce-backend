const express = require("express");
const router = express.Router();

const { createProduct, getProducts, searchProducts } = require("../controllers/product.controller");
const authMiddleware = require("../middlewares/auth.middleware");

// routes
router.get("/", getProducts);
router.get("/search", searchProducts); // ✅ must match export
router.post("/", authMiddleware, createProduct);

module.exports = router;
