import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Plus, Pencil, Trash2 } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import { adminFetchCategories, createCategory, updateCategory, deleteCategory } from "../../api/admin";

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: "", description: "" });

  const loadCategories = async () => {
    setLoading(true);
    try {
      setCategories(await adminFetchCategories());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const resetForm = () => {
    setForm({ name: "", description: "" });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateCategory(editingId, form);
        toast.success("Category updated");
      } else {
        await createCategory(form);
        toast.success("Category created");
      }
      resetForm();
      loadCategories();
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  const handleEdit = (cat) => {
    setEditingId(cat._id);
    setForm({ name: cat.name, description: cat.description || "" });
  };

  const handleDelete = async (id) => {
    if (!confirm("Deactivate this category?")) return;
    try {
      await deleteCategory(id);
      toast.success("Category deactivated");
      loadCategories();
    } catch {
      toast.error("Failed to deactivate category");
    }
  };

  return (
    <AdminLayout>
      <div className="px-8 py-6 max-w-2xl">
        <h1 className="font-display text-2xl font-semibold mb-6">Categories</h1>

        <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-xl p-5 mb-6 space-y-3">
          <p className="text-sm font-medium">{editingId ? "Edit category" : "New category"}</p>
          <input
            required
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
          />
          <input
            placeholder="Description (optional)"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
          />
          <div className="flex gap-2">
            <button
              type="submit"
              className="flex items-center gap-1.5 bg-primary hover:bg-primary-hover text-white text-sm font-medium px-4 py-2 rounded-lg"
            >
              <Plus size={16} /> {editingId ? "Save changes" : "Create"}
            </button>
            {editingId && (
              <button type="button" onClick={resetForm} className="text-sm text-muted hover:text-ink px-2">
                Cancel
              </button>
            )}
          </div>
        </form>

        {loading ? (
          <p className="text-muted">Loading...</p>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
            {categories.map((cat) => (
              <div key={cat._id} className="flex items-center justify-between px-5 py-3">
                <div>
                  <p className="font-medium text-sm">{cat.name}</p>
                  {cat.description && <p className="text-xs text-muted">{cat.description}</p>}
                </div>
                <div className="flex gap-3">
                  <button onClick={() => handleEdit(cat)} className="text-muted hover:text-primary">
                    <Pencil size={16} />
                  </button>
                  <button onClick={() => handleDelete(cat._id)} className="text-muted hover:text-red-500">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminCategories;