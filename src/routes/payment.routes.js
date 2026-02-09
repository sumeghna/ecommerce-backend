const express = require("express");
const router = express.Router();
const { createPaymentIntent } = require("../controllers/payment.controller");
const authMiddleware = require("../middlewares/auth.middleware");

router.post("/create-intent", authMiddleware, createPaymentIntent);

module.exports = router;
