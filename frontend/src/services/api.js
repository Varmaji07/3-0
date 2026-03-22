import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api",
});

// Attach JWT to every request automatically
API.interceptors.request.use((config) => {
    const stored = localStorage.getItem("kanteen_user");
    if (stored) {
        const { token } = JSON.parse(stored);
        if (token) config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// ─── Auth ────────────────────────────────────────────
export const registerUser = (data) => API.post("/auth/register", data);
export const loginUser = (data) => API.post("/auth/login", data);

// ─── Menu ────────────────────────────────────────────
export const getMenu = () => API.get("/menu");

// ─── Menu (Owner) ────────────────────────────────────
export const getAllMenuItems = () => API.get("/menu/all");
export const createMenuItem = (data) => API.post("/menu", data);
export const updateMenuItem = (id, data) => API.put(`/menu/${id}`, data);
export const deleteMenuItem = (id) => API.delete(`/menu/${id}`);
export const toggleAvailability = (id) => API.patch(`/menu/${id}/availability`);

// ─── Orders ──────────────────────────────────────────
export const placeOrder = (data) => API.post("/orders", data);
export const getMyOrders = () => API.get("/orders/my-orders");

// ─── Orders (Owner) ──────────────────────────────────
export const getAllOrders = () => API.get("/orders/all");
export const updateOrderStatus = (id, status) =>
    API.patch(`/orders/${id}/status`, { status });

export default API;
