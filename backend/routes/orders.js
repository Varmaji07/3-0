const express = require("express");
const router = express.Router();
const protect = require("../middleware/auth");
const authorizeRoles = require("../middleware/role");
const {
    placeOrder,
    getMyOrders,
    getAllOrders,
    updateOrderStatus,
} = require("../controllers/orderController");

// Student routes
router.post("/", protect, authorizeRoles("student"), placeOrder);
router.get("/my-orders", protect, authorizeRoles("student"), getMyOrders);

// Canteen owner routes
router.get("/all", protect, authorizeRoles("canteen_owner"), getAllOrders);
router.patch(
    "/:id/status",
    protect,
    authorizeRoles("canteen_owner"),
    updateOrderStatus
);

module.exports = router;
