const express = require("express");
const router = express.Router();
const protect = require("../middleware/auth");
const authorizeRoles = require("../middleware/role");
const {
    getMenuItems,
    getAllMenuItems,
    createMenuItem,
    updateMenuItem,
    deleteMenuItem,
    toggleAvailability,
} = require("../controllers/menuController");

// Public
router.get("/", getMenuItems);

// Protected — canteen_owner only
router.get("/all", protect, authorizeRoles("canteen_owner"), getAllMenuItems);
router.post("/", protect, authorizeRoles("canteen_owner"), createMenuItem);
router.put("/:id", protect, authorizeRoles("canteen_owner"), updateMenuItem);
router.delete("/:id", protect, authorizeRoles("canteen_owner"), deleteMenuItem);
router.patch(
    "/:id/availability",
    protect,
    authorizeRoles("canteen_owner"),
    toggleAvailability
);

module.exports = router;
