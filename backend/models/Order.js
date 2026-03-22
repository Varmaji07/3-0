const mongoose = require("mongoose");
const Counter = require("./Counter");

const orderSchema = new mongoose.Schema(
    {
        orderId: {
            type: Number,
            unique: true,
            index: true,
        },
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: [true, "User ID is required"],
        },
        items: {
            type: [
                {
                    menuItem: {
                        type: mongoose.Schema.Types.ObjectId,
                        ref: "MenuItem",
                        required: true,
                    },
                    quantity: {
                        type: Number,
                        required: true,
                        min: [1, "Quantity must be at least 1"],
                    },
                },
            ],
            validate: {
                validator: (arr) => arr.length > 0,
                message: "Order must contain at least one item",
            },
        },
        totalPrice: {
            type: Number,
            required: [true, "Total price is required"],
            min: [0, "Total price cannot be negative"],
        },
        orderStatus: {
            type: String,
            enum: {
                values: ["pending", "preparing", "ready", "picked_up"],
                message: "{VALUE} is not a valid order status",
            },
            default: "pending",
        },
    },
    { timestamps: true }
);

// ─── Atomic Auto-Increment via Counter ───────────────────────
// Uses findOneAndUpdate with $inc to atomically fetch-and-increment
// the sequence. The { upsert: true, new: true } options ensure:
//   - The counter document is created if it doesn't exist yet
//   - The returned document contains the INCREMENTED value
// This is safe against race conditions because $inc is an atomic
// MongoDB operation — even if two saves happen simultaneously,
// each gets a unique sequential number.
orderSchema.pre("save", async function () {
    if (this.isNew) {
        const counter = await Counter.findOneAndUpdate(
            { _id: "orderId" },
            { $inc: { seq: 1 } },
            { upsert: true, returnDocument: "after" }
        );
        this.orderId = counter.seq;
    }
});

module.exports = mongoose.model("Order", orderSchema);
