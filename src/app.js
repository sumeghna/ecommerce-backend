const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const authRoutes = require("./routes/auth.routes");
const productRoutes = require("./routes/product.routes");
const orderRoutes = require("./routes/order.routes");
const authMiddleware = require("./middlewares/auth.middleware");

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes); // ✅ THIS WAS MISSING

const paymentRoutes = require("./routes/payment.routes");
app.use("/api/payments", paymentRoutes);
const { stripeWebhook } = require("./controllers/payment.controller");

// ⚠️ Make sure this route is before express.json() if you use raw body
app.post("/api/payments/webhook", express.raw({ type: "application/json" }), stripeWebhook);

// test protected route
app.get("/api/protected", authMiddleware, (req, res) => {
  res.json({
    message: "Access granted",
    user: req.user
  });
});

app.get("/", (req, res) => {
  res.send("E-Commerce API running");
});

module.exports = app;
