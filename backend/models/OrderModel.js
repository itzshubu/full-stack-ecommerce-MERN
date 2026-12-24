const mongoose = require("mongoose");

const requiredText = { type: String, required: true, trim: true, maxLength: 200 };

const OrderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "users", required: true, index: true },
    // Copied from the product so later price or name changes don't alter old orders
    items: [
      {
        _id: false,
        productId: { type: Number, required: true },
        name: String,
        image: String,
        price: { type: Number, required: true },
        quantity: { type: Number, required: true, min: 1 },
      },
    ],
    address: {
      fullName: requiredText,
      phone: requiredText,
      street: requiredText,
      city: requiredText,
      state: requiredText,
      postalCode: requiredText,
      country: requiredText,
    },
    paymentMethod: { type: String, enum: ["cod"], default: "cod" },
    subtotal: { type: Number, required: true },
    discount: { type: Number, required: true },
    delivery: { type: Number, required: true },
    total: { type: Number, required: true },
    status: {
      type: String,
      enum: ["pending", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", OrderSchema);
