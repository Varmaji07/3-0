import { useState, useEffect, useRef, useCallback } from "react";
import { getMyOrders } from "../services/api";

const STATUS_CONFIG = {
    pending: { label: "Pending", color: "text-yellow-300", bg: "bg-yellow-400/10", border: "border-yellow-400/30", icon: "⏳", glow: "shadow-yellow-500/10" },
    preparing: { label: "Preparing", color: "text-blue-300", bg: "bg-blue-400/10", border: "border-blue-400/30", icon: "👨‍🍳", glow: "shadow-blue-500/10" },
    ready: { label: "Ready!", color: "text-green-300", bg: "bg-green-400/10", border: "border-green-400/30", icon: "✅", glow: "shadow-green-500/10" },
    picked_up: { label: "Picked Up", color: "text-gray-400", bg: "bg-gray-400/10", border: "border-gray-400/30", icon: "📦", glow: "" },
};

export default function MyOrdersPage() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [toast, setToast] = useState(null);
    const prevOrdersRef = useRef({});

    const fetchOrders = useCallback(async (isInitial = false) => {
        try {
            const { data } = await getMyOrders();

            // Detect status changes for toast notifications
            if (!isInitial) {
                data.forEach((order) => {
                    const prev = prevOrdersRef.current[order._id];
                    if (prev && prev !== order.orderStatus) {
                        const status = STATUS_CONFIG[order.orderStatus];
                        if (order.orderStatus === "ready") {
                            setToast({
                                id: Date.now(),
                                message: `🎉 Order #${order.orderId} is READY for pickup!`,
                                type: "success",
                            });
                        } else if (order.orderStatus === "preparing") {
                            setToast({
                                id: Date.now(),
                                message: `${status.icon} Order #${order.orderId} is now being prepared`,
                                type: "info",
                            });
                        }
                    }
                });
            }

            // Store current statuses for next comparison
            const statusMap = {};
            data.forEach((o) => (statusMap[o._id] = o.orderStatus));
            prevOrdersRef.current = statusMap;

            setOrders(data);
        } catch (err) {
            console.error("Failed to load orders:", err);
        } finally {
            if (isInitial) setLoading(false);
        }
    }, []);

    // Initial fetch + poll every 5 seconds
    useEffect(() => {
        fetchOrders(true);
        const interval = setInterval(() => fetchOrders(false), 5000);
        return () => clearInterval(interval);
    }, [fetchOrders]);

    // Auto-dismiss toast after 5 seconds
    useEffect(() => {
        if (!toast) return;
        const t = setTimeout(() => setToast(null), 5000);
        return () => clearTimeout(t);
    }, [toast]);

    const activeOrders = orders.filter((o) => o.orderStatus !== "picked_up");
    const pastOrders = orders.filter((o) => o.orderStatus === "picked_up");

    return (
        <div className="min-h-screen">
            {/* Toast Notification */}
            {toast && <Toast toast={toast} onClose={() => setToast(null)} />}

            {/* Header */}
            <div className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-900/30 via-transparent to-indigo-900/30" />
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-3 animate-fade-in-up">
                        My{" "}
                        <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
                            Orders
                        </span>
                    </h1>
                    <p className="text-gray-400 text-lg animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                        Track your current orders — updates automatically every 5s
                    </p>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                {loading ? (
                    <div className="flex justify-center items-center py-32">
                        <div className="w-12 h-12 border-4 border-violet-500/30 border-t-violet-500 rounded-full animate-spin" />
                    </div>
                ) : orders.length === 0 ? (
                    <div className="text-center py-32 animate-fade-in-up">
                        <span className="text-6xl mb-4 block">📋</span>
                        <h2 className="text-2xl font-bold text-gray-300 mb-2">No orders yet</h2>
                        <p className="text-gray-500">Place your first order from the menu!</p>
                    </div>
                ) : (
                    <>
                        {/* Active Orders */}
                        {activeOrders.length > 0 && (
                            <section className="mb-12">
                                <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                                    Active Orders
                                    <span className="text-xs text-gray-500 font-normal ml-2">• Live</span>
                                </h2>
                                <div className="space-y-4 stagger">
                                    {activeOrders.map((order) => (
                                        <OrderCard key={order._id} order={order} active />
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Past Orders */}
                        {pastOrders.length > 0 && (
                            <section>
                                <h2 className="text-xl font-bold text-gray-400 mb-6">Past Orders</h2>
                                <div className="space-y-4 stagger">
                                    {pastOrders.map((order) => (
                                        <OrderCard key={order._id} order={order} />
                                    ))}
                                </div>
                            </section>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}

/* ─────── Toast Component ─────── */
function Toast({ toast, onClose }) {
    return (
        <div className="fixed top-20 right-4 z-[70] animate-fade-in-up">
            <div
                className={`flex items-center gap-3 px-5 py-4 rounded-xl shadow-2xl border backdrop-blur-xl max-w-sm ${toast.type === "success"
                        ? "bg-green-500/15 border-green-500/40 text-green-200 shadow-green-500/20"
                        : "bg-blue-500/15 border-blue-500/40 text-blue-200 shadow-blue-500/20"
                    }`}
            >
                <span className="text-lg flex-1 font-medium">{toast.message}</span>
                <button
                    onClick={onClose}
                    className="p-1 rounded-lg hover:bg-white/10 text-current opacity-60 hover:opacity-100 transition-all cursor-pointer"
                >
                    ✕
                </button>
            </div>
        </div>
    );
}

/* ─────── Order Card ─────── */
function OrderCard({ order, active }) {
    const status = STATUS_CONFIG[order.orderStatus] || STATUS_CONFIG.pending;
    const date = new Date(order.createdAt).toLocaleString("en-IN", {
        day: "numeric", month: "short", year: "numeric",
        hour: "2-digit", minute: "2-digit",
    });

    return (
        <div
            className={`backdrop-blur-xl bg-[rgba(30,30,50,0.6)] border rounded-2xl p-6 transition-all duration-300 ${active
                    ? `border-gray-700/50 hover:border-violet-500/30 hover:shadow-lg ${status.glow}`
                    : "border-gray-800/40 opacity-70"
                }`}
        >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                {/* Order ID + Date */}
                <div>
                    <div className="flex items-center gap-3 mb-1">
                        <span className="font-mono text-lg font-bold text-white tracking-wider">
                            #{order.orderId}
                        </span>
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${status.bg} ${status.border} border ${status.color}`}>
                            <span>{status.icon}</span>
                            {status.label}
                        </span>
                    </div>
                    <p className="text-gray-500 text-sm">{date}</p>
                </div>

                {/* Total */}
                <div className="text-right">
                    <p className="text-2xl font-bold text-white">₹{order.totalPrice}</p>
                </div>
            </div>

            {/* Items */}
            <div className="flex flex-wrap gap-2">
                {order.items?.map((i, idx) => (
                    <span
                        key={idx}
                        className="px-3 py-1.5 rounded-lg bg-white/5 border border-gray-700/30 text-sm text-gray-300"
                    >
                        {i.menuItem?.name || "Item"} <span className="text-gray-500">× {i.quantity}</span>
                    </span>
                ))}
            </div>
        </div>
    );
}
