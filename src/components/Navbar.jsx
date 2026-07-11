import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, User, LogOut, LayoutDashboard } from "lucide-react";
import { useAuthStore } from "../store/authStore";
import api from "../api/axios";
import toast from "react-hot-toast";

const Navbar = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } catch {
      // even if the API call fails, clear local state so the user isn't stuck
    }
    logout();
    toast.success("Logged out");
    navigate("/login");
  };

  return (
    <nav className="border-b border-gray-200 bg-white sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="font-display text-xl font-semibold">
          Storefront
        </Link>

        <div className="flex items-center gap-5">
          {user?.role === "admin" && (
            <Link to="/admin" className="flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink">
              <LayoutDashboard size={18} />
              Admin
            </Link>
          )}

          {user ? (
            <>
              <Link to="/cart" className="text-muted hover:text-ink">
                <ShoppingCart size={20} />
              </Link>
              <Link to="/orders" className="text-muted hover:text-ink">
                <User size={20} />
              </Link>
              <button onClick={handleLogout} className="text-muted hover:text-ink">
                <LogOut size={20} />
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="bg-primary hover:bg-primary-hover text-white text-sm font-medium px-4 py-2 rounded-lg"
            >
              Sign in
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;