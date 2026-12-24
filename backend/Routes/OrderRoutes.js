const express = require("express");
const router = express.Router();
const User = require("../models/UserModel.js");
const Order = require("../models/OrderModel.js");
const authMiddleware = require("../middleware/auth.js");
const { calculateTotals, salePrice } = require("../utils/pricing.js");

const ADDRESS_FIELDS = ["fullName", "phone", "street", "city", "state", "postalCode", "country"];

router.use(authMiddleware);

// GET /user/orders — newest first
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find({ user: req.userId }).sort({ createdAt: -1 }).lean();
    res.status(200).json({ orders });
  } catch (error) {
    console.error("GET /user/orders error:", error.message);
    res.status(500).json({ message: "Failed to fetch orders" });
  }
});

// POST /user/orders — body: { address, expectedTotal }. Orders everything in the cart.
router.post("/", async (req, res) => {
  try {
    const address = {};
    for (const field of ADDRESS_FIELDS) {
      const value = req.body.address?.[field];
      if (typeof value !== "string" || !value.trim()) {
        return res.status(400).json({ message: `Delivery address: ${field} is required` });
      }
      address[field] = value.trim();
    }

    const user = await User.findById(req.userId).populate("cart.producttId");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const lines = user.cart.filter((entry) => entry.producttId);
    if (lines.length === 0) {
      return res.status(400).json({ message: "Your cart is empty" });
    }

    // Prices always come from the database, never from the browser
    const totals = calculateTotals(
      lines.map((entry) => ({ price: entry.producttId.price, quantity: entry.quentity }))
    );
    if (Number(req.body.expectedTotal) !== totals.total) {
      return res.status(409).json({
        message: "Your cart or its prices changed. Please review it and try again.",
      });
    }

    const order = new Order({
      user: user._id,
      items: lines.map(({ producttId: product, quentity }) => ({
        productId: product.productId,
        name: product.name,
        image: product.image,
        price: salePrice(product.price),
        quantity: quentity,
      })),
      address,
      ...totals,
    });
    const invalid = order.validateSync();
    if (invalid) {
      return res.status(400).json({ message: "Please check the delivery address" });
    }

    // Empty the cart only if it is still the one priced above, so a double
    // click or a second tab can't place the same order twice
    const cart = user.cart.map((entry) => ({
      producttId: entry.producttId?._id,
      quentity: entry.quentity,
    }));
    const claimed = await User.updateOne(
      { _id: user._id, updatedAt: user.updatedAt, "cart.0": { $exists: true } },
      { $set: { cart: [] } }
    );
    if (claimed.modifiedCount === 0) {
      return res.status(409).json({
        message: "Your cart changed while ordering. Please review it and try again.",
      });
    }

    try {
      await order.save();
    } catch (error) {
      await User.updateOne({ _id: user._id }, { $set: { cart: cart.filter((e) => e.producttId) } });
      throw error;
    }

    res.status(201).json({ message: "Order placed", order });
  } catch (error) {
    console.error("POST /user/orders error:", error.message);
    res.status(500).json({ message: "Failed to place the order" });
  }
});

module.exports = router;
