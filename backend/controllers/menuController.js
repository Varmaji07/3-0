const MenuItem = require("../models/MenuItem");

// --------------- GET /api/menu (public) ---------------
exports.getMenuItems = async (req, res) => {
    try {
        const items = await MenuItem.find({ isAvailable: true }).sort({
            createdAt: -1,
        });
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

// --------------- GET /api/menu/all (canteen_owner) ---------------
exports.getAllMenuItems = async (req, res) => {
    try {
        const items = await MenuItem.find().sort({ createdAt: -1 });
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

// --------------- POST /api/menu (canteen_owner) ---------------
exports.createMenuItem = async (req, res) => {
    try {
        const { name, description, price, imageURL } = req.body;

        if (!name || price === undefined) {
            return res
                .status(400)
                .json({ message: "Please provide name and price" });
        }

        const item = await MenuItem.create({ name, description, price, imageURL });
        res.status(201).json(item);
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

// --------------- PUT /api/menu/:id (canteen_owner) ---------------
exports.updateMenuItem = async (req, res) => {
    try {
        const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });

        if (!item) {
            return res.status(404).json({ message: "Menu item not found" });
        }

        res.json(item);
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

// --------------- DELETE /api/menu/:id (canteen_owner) ---------------
exports.deleteMenuItem = async (req, res) => {
    try {
        const item = await MenuItem.findByIdAndDelete(req.params.id);

        if (!item) {
            return res.status(404).json({ message: "Menu item not found" });
        }

        res.json({ message: "Menu item deleted" });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

// --------------- PATCH /api/menu/:id/availability (canteen_owner) ---------------
exports.toggleAvailability = async (req, res) => {
    try {
        const item = await MenuItem.findById(req.params.id);

        if (!item) {
            return res.status(404).json({ message: "Menu item not found" });
        }

        item.isAvailable = !item.isAvailable;
        await item.save();

        res.json({
            message: `Item is now ${item.isAvailable ? "available" : "out of stock"}`,
            item,
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};
