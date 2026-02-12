import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    coverImage: {
      type: String,
      required: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    category: {
      type: String,
      enum: [
        "general",
        "electronics",
        "clothing",
        "books",
        "home",
        "beauty",
        "other",
      ],
      default: "general",
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },

    rejectionReason: {
      type: String,
      trim: true,
    },

    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

productSchema.index({ sellerId: 1 });
productSchema.index({ status: 1 });

export default mongoose.model("Product", productSchema);
