import { NavLink } from "react-router-dom";
import { Package, Tags, ClipboardList, LayoutDashboard, AlertTriangle } from "lucide-react";

const NAV_ITEMS = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/admin/products", label: "Products", icon: Package },
  { to: "/admin/categories", label: "Categories", icon: Tags },
  { to: "/admin/orders", label: "Orders", icon: ClipboardList },
  { to: "/admin/low-stock", label: "Low stock", icon: AlertTriangle },
];

const AdminLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-60 bg-ink text-white flex-shrink-0 flex flex-col">
        <div className="px-6 py-5 border-b border-white/10">
          <p className="font-display font-semibold text-lg">Admin</p>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive ? "bg-primary text-white" : "text-gray-300 hover:bg-white/5"
                }`
              }
            >
              <Icon size={17} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="px-6 py-4 border-t border-white/10">
          <NavLink to="/" className="text-xs text-gray-400 hover:text-white">
            ← Back to store
          </NavLink>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 bg-cloud overflow-y-auto">{children}</main>
    </div>
  );
};

export default AdminLayout;