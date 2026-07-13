import { useEffect, useState } from "react";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { TrendingUp, ShoppingBag } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import { fetchAnalytics } from "../../api/admin";

const STATUS_COLORS = {
  pending: "#9CA3AF",
  paid: "#3B82F6",
  shipped: "#F59E0B",
  delivered: "#16A34A",
  cancelled: "#EF4444",
  refunded: "#A855F7",
};

const AdminOverview = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <AdminLayout><div className="px-8 py-6 text-muted">Loading analytics...</div></AdminLayout>;
  if (!data) return <AdminLayout><div className="px-8 py-6 text-muted">No data available.</div></AdminLayout>;

  // Format dates for the revenue chart (e.g. "2026-07-10" -> "Jul 10")
  const revenueChartData = data.revenueByDay.map((d) => ({
    date: new Date(d._id).toLocaleDateString("en-IN", { month: "short", day: "numeric" }),
    revenue: d.revenue,
    orders: d.orders,
  }));

  const statusChartData = data.ordersByStatus.map((s) => ({
    name: s._id,
    value: s.count,
  }));

  return (
    <AdminLayout>
      <div className="px-8 py-6">
        <h1 className="font-display text-2xl font-semibold mb-6">Overview</h1>

        {/* Headline cards */}
        <div className="grid grid-cols-2 gap-5 mb-8">
          <div className="bg-white border border-gray-200 rounded-xl p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center">
              <TrendingUp size={20} className="text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted">Total revenue</p>
              <p className="font-display text-2xl font-semibold">₹{data.totalRevenue.toLocaleString("en-IN")}</p>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-lg bg-accent/20 flex items-center justify-center">
              <ShoppingBag size={20} className="text-amber-600" />
            </div>
            <div>
              <p className="text-xs text-muted">Completed orders</p>
              <p className="font-display text-2xl font-semibold">{data.totalOrders}</p>
            </div>
          </div>
        </div>

        {/* Revenue over time */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
          <h2 className="font-display font-semibold mb-4">Revenue — last 30 days</h2>
          {revenueChartData.length === 0 ? (
            <p className="text-sm text-muted">No revenue data yet in this window.</p>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={revenueChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                <YAxis tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                <Tooltip
                  formatter={(value, name) => [name === "revenue" ? `₹${value}` : value, name === "revenue" ? "Revenue" : "Orders"]}
                  contentStyle={{ borderRadius: 8, border: "1px solid #E5E7EB", fontSize: 13 }}
                />
                <Line type="monotone" dataKey="revenue" stroke="#4338CA" strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Top products */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="font-display font-semibold mb-4">Top products</h2>
            {data.topProducts.length === 0 ? (
              <p className="text-sm text-muted">No sales yet.</p>
            ) : (
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={data.topProducts} layout="vertical" margin={{ left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                  <YAxis dataKey="_id" type="category" width={100} tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                  <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #E5E7EB", fontSize: 13 }} />
                  <Bar dataKey="unitsSold" fill="#4338CA" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* Order status distribution */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="font-display font-semibold mb-4">Orders by status</h2>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={statusChartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label={({ name, value }) => `${name} (${value})`}
                  labelLine={false}
                >
                  {statusChartData.map((entry) => (
                    <Cell key={entry.name} fill={STATUS_COLORS[entry.name] || "#9CA3AF"} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #E5E7EB", fontSize: 13 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminOverview;