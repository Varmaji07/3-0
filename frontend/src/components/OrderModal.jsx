import { useNavigate } from "react-router-dom";

const STATUS_CONFIG = {
    pending: { label: "Pending", color: "text-yellow-300", bg: "bg-yellow-400/10", border: "border-yellow-400/30", icon: "⏳" },
    preparing: { label: "Preparing", color: "text-blue-300", bg: "bg-blue-400/10", border: "border-blue-400/30", icon: "👨‍🍳" },
    ready: { label: "Ready", color: "text-green-300", bg: "bg-green-400/10", border: "border-green-400/30", icon: "✅" },
    picked_up: { label: "Picked Up", color: "text-gray-400", bg: "bg-gray-400/10", border: "border-gray-400/30", icon: "📦" },
};

export default function OrderModal({ order, onClose }) {
    const navigate = useNavigate();
    const status = STATUS_CONFIG[order.orderStatus] || STATUS_CONFIG.pending;

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={onClose} />

            {/* Modal */}
            <div className="relative w-full max-w-lg backdrop-blur-xl bg-[rgba(25,25,45,0.95)] border border-gray-700/50 rounded-3xl p-8 shadow-2xl animate-scale-in">
                {/* Success Badge */}
                <div className="text-center mb-6">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/10 border-2 border-green-500/30 mb-4 animate-pulse-glow">
                        <span className="text-4xl">✅</span>
                    </div>
                    <h2 className="text-2xl font-bold text-white">Order Placed!</h2>
                    <p className="text-gray-400 mt-1">Your food is being prepared</p>
                </div>

                {/* Order ID — big, prominent */}
                <div className="text-center mb-6 p-6 rounded-2xl bg-gradient-to-br from-violet-600/20 to-indigo-600/20 border border-violet-500/30">
                    <p className="text-sm text-violet-300 font-medium mb-2 uppercase tracking-wider">
                        Pickup Code
                    </p>
                    <p className="text-5xl font-black text-white tracking-[0.15em] font-mono">
                        {order.orderId}
                    </p>
                    <p className="text-xs text-gray-400 mt-2">Show this code at the counter</p>
                </div>

                {/* Status */}
                <div className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl ${status.bg} ${status.border} border mb-6`}>
                    <span className="text-xl">{status.icon}</span>
                    <span className={`font-semibold ${status.color}`}>Status: {status.label}</span>
                </div>

                {/* Order Summary */}
                <div className="space-y-2 mb-6">
                    {order.items?.map((i, idx) => (
                        <div key={idx} className="flex justify-between text-sm">
                            <span className="text-gray-300">
                                {i.menuItem?.name || "Item"} × {i.quantity}
                            </span>
                            <span className="text-gray-400">
                                ₹{(i.menuItem?.price || 0) * i.quantity}
                            </span>
                        </div>
                    ))}
                    <div className="flex justify-between pt-3 mt-3 border-t border-gray-700/50">
                        <span className="text-white font-bold">Total</span>
                        <span className="text-white font-bold text-lg">₹{order.totalPrice}</span>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                    <button
                        onClick={() => { onClose(); navigate("/my-orders"); }}
                        className="flex-1 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 active:scale-[0.98] shadow-lg shadow-violet-500/25 transition-all duration-200 cursor-pointer"
                    >
                        View My Orders
                    </button>
                    <button
                        onClick={onClose}
                        className="px-6 py-3 rounded-xl font-semibold text-gray-300 bg-white/5 border border-gray-700/50 hover:bg-white/10 hover:text-white active:scale-[0.98] transition-all duration-200 cursor-pointer"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}
