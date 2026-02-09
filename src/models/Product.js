const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String
    },
    price: {
      type: Number,
      required: true
    },
    category: {
      type: String,
      required: true
    },
    stock: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

/* ---------- INDEXES ---------- */

// 1️⃣ TEXT INDEX (search)
productSchema.index({
  name: "text",
  description: "text"
});

// 2️⃣ COMPOUND INDEX (ESR rule)
productSchema.index({ category: 1, price: 1 });

// 3️⃣ DOMAIN-SPECIFIC INDEX
productSchema.index({ category: 1, createdAt: -1 });

module.exports = mongoose.model("Product", productSchema);
