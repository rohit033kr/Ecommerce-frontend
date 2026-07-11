import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Plus, Pencil, Trash2 } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import ProductFormModal from "./ProductFormModal";
import {
  adminFetchProducts,
  adminFetchCategories,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../../api/admin";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const [productsRes, categoriesRes] = await Promise.all([
        adminFetchProducts({ limit: 100 }),
        adminFetchCategories(),
      ]);
      setProducts(productsRes.products);
      setCategories(categoriesRes);
    } catch {
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreate = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setModalOpen(true);
  };

  const handleSubmit = async (formData) => {
    try {
      if (editingProduct) {
        await updateProduct(editingProduct._id, formData);
        toast.success("Product updated");
      } else {
        await createProduct(formData);
        toast.success("Product created");
      }
      setModalOpen(false);
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Deactivate this product? It will no longer be visible to customers.")) return;
    try {
      await deleteProduct(id);
      toast.success("Product deactivated");
      loadData();
    } catch {
      toast.error("Failed to deactivate product");
    }
  };

  return (
    <AdminLayout>
      <div className="px-8 py-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-display text-2xl font-semibold">Products</h1>
          <button
            onClick={handleCreate}
            className="flex items-center gap-1.5 bg-primary hover:bg-primary-hover text-white text-sm font-medium px-4 py-2 rounded-lg"
          >
            <Plus size={16} /> New product
          </button>
        </div>

        {loading ? (
          <p className="text-muted">Loading...</p>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-muted">
                <tr>
                  <th className="px-5 py-3 font-medium">Name</th>
                  <th className="px-5 py-3 font-medium">Category</th>
                  <th className="px-5 py-3 font-medium">Price</th>
                  <th className="px-5 py-3 font-medium">Stock</th>
                  <th className="px-5 py-3 font-medium"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.map((product) => (
                  <tr key={product._id}>
                    <td className="px-5 py-3 font-medium">{product.name}</td>
                    <td className="px-5 py-3 text-muted">{product.category?.name}</td>
                    <td className="px-5 py-3">₹{product.price}</td>
                    <td className="px-5 py-3">
                      <span className={product.stock <= product.lowStockThreshold ? "text-amber-600 font-medium" : ""}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex justify-end gap-3">
                        <button onClick={() => handleEdit(product)} className="text-muted hover:text-primary">
                          <Pencil size={16} />
                        </button>
                        <button onClick={() => handleDelete(product._id)} className="text-muted hover:text-red-500">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {modalOpen && (
          <ProductFormModal
            product={editingProduct}
            categories={categories}
            onClose={() => setModalOpen(false)}
            onSubmit={handleSubmit}
          />
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminProducts;