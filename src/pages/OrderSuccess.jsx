import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle, Loader } from "lucide-react";
import Layout from "../components/Layout";
import api from "../api/axios";

const OrderSuccess = () => {
  const navigate = useNavigate();
  const [status, setStatus] = useState("confirming"); // confirming | confirmed | timeout

  useEffect(() => {
    let attempts = 0;
    const maxAttempts = 8; // ~8 * 1.5s = 12 seconds of polling

    const poll = setInterval(async () => {
      attempts += 1;
      try {
        const { data: orders } = await api.get("/orders");
        // Most recent order, sorted by createdAt desc from the backend
        const latestOrder = orders[0];

        if (latestOrder && latestOrder.status === "paid") {
          setStatus("confirmed");
          clearInterval(poll);
        } else if (attempts >= maxAttempts) {
          setStatus("timeout");
          clearInterval(poll);
        }
      } catch {
        // keep polling despite transient errors
      }
    }, 1500);

    return () => clearInterval(poll);
  }, []);

  return (
    <Layout>
      <div className="max-w-md mx-auto px-6 py-24 text-center">
        {status === "confirming" && (
          <>
            <Loader className="animate-spin mx-auto mb-4 text-primary" size={40} />
            <h1 className="font-display text-xl font-semibold mb-2">Confirming your payment</h1>
            <p className="text-muted text-sm">This usually takes just a few seconds.</p>
          </>
        )}

        {status === "confirmed" && (
          <>
            <CheckCircle className="mx-auto mb-4 text-green-600" size={48} />
            <h1 className="font-display text-xl font-semibold mb-2">Order confirmed</h1>
            <p className="text-muted text-sm mb-6">Your payment was successful and your order is being processed.</p>
            <button
              onClick={() => navigate("/orders")}
              className="bg-primary hover:bg-primary-hover text-white font-medium rounded-lg px-6 py-2.5"
            >
              View your orders
            </button>
          </>
        )}

        {status === "timeout" && (
          <>
            <h1 className="font-display text-xl font-semibold mb-2">Still confirming</h1>
            <p className="text-muted text-sm mb-6">
              Your payment was received but we're taking a bit longer than usual to confirm it. Check your orders page in a moment.
            </p>
            <button
              onClick={() => navigate("/orders")}
              className="bg-primary hover:bg-primary-hover text-white font-medium rounded-lg px-6 py-2.5"
            >
              Go to orders
            </button>
          </>
        )}
      </div>
    </Layout>
  );
};

export default OrderSuccess;