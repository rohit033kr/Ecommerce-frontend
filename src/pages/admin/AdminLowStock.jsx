import { useEffect, useState } from "react";
import { AlertTriangle } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import { fetchLowStockProducts } from "../../api/admin";

const AdminLowStock = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLowStockProducts()
      .then(setProducts)
      .finally(() => setLoading(false));
  }, []);

  return (
    <AdminLayout>
      <div className="px-8 py-6">
        <h1 className="font-display text-2xl font-semibold mb-6">Low stock alerts</h1>

        {loading ? (
          <p className="text-muted">Loading...</p>
        ) : products.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-xl p-8 text-center text-muted">
            All products are well-stocked. Nothing needs attention right now.
          </div>
        ) : (
          <div className="space-y-3">
            {products.map((product) => (
              <div
                key={product._id}
                className="flex items-center justify-between bg-white border border-amber-200 bg-amber-50/50 rounded-xl px-5 py-4"
              >
                <div className="flex items-center gap-3">
                  <AlertTriangle size={18} className="text-amber-600" />
                  <div>
                    <p className="font-medium text-sm">{product.name}</p>
                    <p className="text-xs text-muted">
                      Threshold: {product.lowStockThreshold} units
                    </p>
                  </div>
                </div>
                <span className="font-display font-semibold text-amber-600">
                  {product.stock} left
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminLowStock;