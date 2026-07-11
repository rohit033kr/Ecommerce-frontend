import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import AdminLayout from "../../components/AdminLayout";
import { adminFetchOrders, updateOrderStatus, refundOrder } from "../../api/admin";

const STATUS_STYLES = {
  pending: "bg-gray-100 text-gray-700",
  paid: "bg-blue-100 text-blue-700",
  shipped: "bg-amber-100 text-amber-700",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
  refunded: "bg-purple-100 text-purple-700",
};

// Mirrors the backend's validTransitions map exactly — keeps the UI honest
// about what's actually allowed, instead of letting the admin pick anything
// and finding out it fails only after submitting.
const NEXT_STATUS_OPTIONS = {
  paid: ["shipped", "cancelled"],
  shipped: ["delivered"],
};

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("");

  const loadOrders = async () => {
    setLoading(true);
    try {
      const params = statusFilter ? { status: statusFilter } : {};
      const { orders } = await adminFetchOrders(params);
      setOrders(orders);
    } catch {
      toast.error("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, [statusFilter]);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
      toast.success(`Order marked as ${newStatus}`);
      loadOrders();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update status");
    }
  };

  const handleRefund = async (orderId) => {
    if (!confirm("Refund this order? Stock will be restored and the customer refunded via Razorpay.")) return;
    try {
      await refundOrder(orderId);
      toast.success("Order refunded");
      loadOrders();
    } catch (err) {
      toast.error(err.response?.data?.message || "Refund failed");
    }
  };

  return (
    <AdminLayout>
      <div className="px-8 py-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-display text-2xl font-semibold">Orders</h1>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
          >
            <option value="">All statuses</option>
            <option value="paid">Paid</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="refunded">Refunded</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        {loading ? (
          <p className="text-muted">Loading...</p>
        ) : orders.length === 0 ? (
          <p className="text-muted">No orders found.</p>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-muted">
                <tr>
                  <th className="px-5 py-3 font-medium">Order</th>
                  <th className="px-5 py-3 font-medium">Customer</th>
                  <th className="px-5 py-3 font-medium">Items</th>
                  <th className="px-5 py-3 font-medium">Total</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {orders.map((order) => {
                  const nextOptions = NEXT_STATUS_OPTIONS[order.status] || [];
                  return (
                    <tr key={order._id}>
                      <td className="px-5 py-3">
                        <p className="font-medium">#{order._id.slice(-8).toUpperCase()}</p>
                        <p className="text-xs text-muted">
                          {new Date(order.createdAt).toLocaleDateString("en-IN")}
                        </p>
                      </td>
                      <td className="px-5 py-3">
                        <p>{order.user?.name}</p>
                        <p className="text-xs text-muted">{order.user?.email}</p>
                      </td>
                      <td className="px-5 py-3 text-muted">
                        {order.items.map((i) => i.name).join(", ")}
                      </td>
                      <td className="px-5 py-3 font-medium">₹{order.subtotal}</td>
                      <td className="px-5 py-3">
                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${STATUS_STYLES[order.status]}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2 justify-end">
                          {nextOptions.length > 0 && (
                            <select
                              defaultValue=""
                              onChange={(e) => e.target.value && handleStatusChange(order._id, e.target.value)}
                              className="border border-gray-300 rounded-lg px-2 py-1.5 text-xs"
                            >
                              <option value="" disabled>Update status</option>
                              {nextOptions.map((opt) => (
                                <option key={opt} value={opt}>Mark as {opt}</option>
                              ))}
                            </select>
                          )}
                          {["paid", "shipped"].includes(order.status) && (
                            <button
                              onClick={() => handleRefund(order._id)}
                              className="text-xs font-medium text-red-500 hover:underline"
                            >
                              Refund
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminOrders;