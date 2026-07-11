import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Trash2 } from "lucide-react";
import Layout from "../components/Layout";
import { fetchCart, updateCartItem, removeCartItem, createCheckoutOrder } from "../api/cart";
import { loadRazorpayScript } from "../utils/loadRazorpay";
import { useAuthStore } from "../store/authStore";

const Cart = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [cart, setCart] = useState({ items: [], subtotal: 0 });
  const [loading, setLoading] = useState(true);
  const [checkingOut, setCheckingOut] = useState(false);

  const loadCart = () => {
    fetchCart()
      .then(setCart)
      .catch(() => toast.error("Failed to load cart"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    loadCart();
  }, [user]);

  const handleQuantityChange = async (productId, quantity) => {
    if (quantity < 1) return;
    try {
      await updateCartItem(productId, quantity);
      loadCart();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update quantity");
    }
  };

  const handleRemove = async (productId) => {
    try {
      await removeCartItem(productId);
      toast.success("Item removed");
      loadCart();
    } catch {
      toast.error("Failed to remove item");
    }
  };

  const handleCheckout = async () => {
    setCheckingOut(true);
    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        toast.error("Failed to load payment gateway. Check your connection.");
        return;
      }

      const { orderId, amount, currency, keyId } = await createCheckoutOrder();

      const options = {
        key: keyId,
        amount,
        currency,
        order_id: orderId,
        name: "Storefront",
        description: "Order payment",
        handler: function (response) {
          // We do NOT create the order here — the webhook is the source of
          // truth. This just tells the user payment was received and takes
          // them to a page that polls for confirmation.
          navigate(`/order/success?payment_id=${response.razorpay_payment_id}`);
        },
        prefill: {
          name: user.name,
          email: user.email,
        },
        theme: {
          color: "#4338CA",
        },
        modal: {
          ondismiss: function () {
            setCheckingOut(false);
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to start checkout");
      setCheckingOut(false);
    }
  };

  if (loading) return <Layout><div className="text-center py-20 text-muted">Loading cart...</div></Layout>;

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-6 py-10">
        <h1 className="font-display text-2xl font-semibold mb-8">Your cart</h1>

        {cart.items.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted mb-4">Your cart is empty</p>
            <button
              onClick={() => navigate("/")}
              className="text-primary font-medium hover:underline"
            >
              Continue shopping
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {/* Items */}
            <div className="md:col-span-2 space-y-4">
              {cart.items.map((item) => (
                <div key={item.product.id} className="flex gap-4 bg-white border border-gray-200 rounded-xl p-4">
                  <div className="w-20 h-20 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden">
                    {item.product.image && (
                      <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                    )}
                  </div>

                  <div className="flex-1">
                    <h3 className="font-medium">{item.product.name}</h3>
                    <p className="text-sm text-muted mb-2">₹{item.product.price} each</p>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center border border-gray-300 rounded-lg">
                        <button
                          onClick={() => handleQuantityChange(item.product.id, item.quantity - 1)}
                          className="px-2.5 py-1 text-muted hover:text-ink"
                        >−</button>
                        <span className="px-3 text-sm font-medium">{item.quantity}</span>
                        <button
                          onClick={() => handleQuantityChange(item.product.id, item.quantity + 1)}
                          disabled={item.quantity >= item.product.stock}
                          className="px-2.5 py-1 text-muted hover:text-ink disabled:opacity-40"
                        >+</button>
                      </div>

                      <button
                        onClick={() => handleRemove(item.product.id)}
                        className="text-muted hover:text-red-500"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  <p className="font-display font-semibold">₹{item.lineTotal}</p>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 h-fit">
              <h2 className="font-display font-semibold mb-4">Order summary</h2>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted">Subtotal</span>
                <span>₹{cart.subtotal}</span>
              </div>
              <div className="border-t border-gray-200 my-4" />
              <div className="flex justify-between font-semibold mb-6">
                <span>Total</span>
                <span>₹{cart.subtotal}</span>
              </div>

              <button
                onClick={handleCheckout}
                disabled={checkingOut}
                className="w-full bg-primary hover:bg-primary-hover text-white font-medium rounded-lg py-3 disabled:opacity-60"
              >
                {checkingOut ? "Processing..." : "Checkout"}
              </button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Cart;