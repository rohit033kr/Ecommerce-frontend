import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import OrderSuccess from "./pages/OrderSuccess";
import Orders from "./pages/Orders";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminCategories from "./pages/admin/AdminCategories";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminLowStock from "./pages/admin/AdminLowStock";
import AdminOverview from "./pages/admin/AdminOverview";

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-center" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products/:slug" element={<ProductDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
        <Route path="/order/success" element={<ProtectedRoute><OrderSuccess /></ProtectedRoute>} />
        <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute adminOnly>
              <AdminOverview />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/products"
          element={<ProtectedRoute adminOnly><AdminProducts /></ProtectedRoute>}
        />
        <Route
          path="/admin/categories"
          element={<ProtectedRoute adminOnly><AdminCategories /></ProtectedRoute>}
        />
        <Route
          path="/admin/orders"
          element={<ProtectedRoute adminOnly><AdminOrders /></ProtectedRoute>}
        />
        <Route
          path="/admin/low-stock"
          element={<ProtectedRoute adminOnly><AdminLowStock /></ProtectedRoute>}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;