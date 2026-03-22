/**
 * Role-based authorization — factory that returns middleware
 * checking whether req.user.role is in the allowed list.
 *
 * Usage:  authorizeRoles("canteen_owner")
 */
const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                message: `Role '${req.user.role}' is not authorized to access this resource`,
            });
        }
        next();
    };
};

module.exports = authorizeRoles;
