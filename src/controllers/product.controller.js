const Product = require("../models/Product");

// CREATE
exports.createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// GET ALL
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// SEARCH + CURSOR PAGINATION
exports.searchProducts = async (req, res) => {
  try {
    const { q, category, cursor } = req.query;
    const limit = 5;
    const query = {};

    if (q) query.$text = { $search: q };
    if (category) query.category = category;
    if (cursor) query._id = { $gt: cursor };

    const products = await Product.find(query).sort({ _id: 1 }).limit(limit + 1);
    const hasNextPage = products.length > limit;
    if (hasNextPage) products.pop();

    res.json({
      nextCursor: hasNextPage ? products[products.length - 1]._id : null,
      data: products,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
