import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import Layout from "../components/Layout";
import api from "../api/axios";
import { fetchProductBySlug, submitReview } from "../api/products";
import { useAuthStore } from "../store/authStore";

const ProductDetail = () => {
  const { slug } = useParams();
  const { user } = useAuthStore();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });
  const [addingToCart, setAddingToCart] = useState(false);

  const loadProduct = () => {
    fetchProductBySlug(slug).then(setProduct).catch(() => toast.error("Product not found"));
  };

  useEffect(() => {
    loadProduct();
  }, [slug]);

  const handleAddToCart = async () => {
    if (!user) {
      toast.error("Please sign in to add items to cart");
      return;
    }
    setAddingToCart(true);
    try {
      await api.post("/cart", { productId: product._id, quantity });
      toast.success("Added to cart");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add to cart");
    } finally {
      setAddingToCart(false);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    try {
      await submitReview(product._id, reviewForm);
      toast.success("Review added");
      setReviewForm({ rating: 5, comment: "" });
      loadProduct();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to submit review");
    }
  };

  if (!product) return <Layout><div className="text-center py-20 text-muted">Loading...</div></Layout>;

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-12">
        {/* Image */}
        <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
          {product.images?.[0] ? (
            <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-300 font-display">No image</div>
          )}
        </div>

        {/* Info */}
        <div>
          <p className="text-sm text-muted mb-2">{product.category?.name}</p>
          <h1 className="font-display text-3xl font-semibold mb-3">{product.name}</h1>

          {product.numReviews > 0 && (
            <p className="text-sm text-muted mb-4">★ {product.averageRating} · {product.numReviews} reviews</p>
          )}

          <p className="font-display text-3xl font-semibold text-primary mb-6">₹{product.price}</p>
          <p className="text-muted leading-relaxed mb-8">{product.description}</p>

          {product.stock > 0 ? (
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-2 text-muted hover:text-ink"
                >−</button>
                <span className="px-4 font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  className="px-3 py-2 text-muted hover:text-ink"
                >+</button>
              </div>
              <span className="text-sm text-muted">{product.stock} in stock</span>
            </div>
          ) : (
            <p className="text-red-500 font-medium mb-6">Out of stock</p>
          )}

          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0 || addingToCart}
            className="w-full bg-primary hover:bg-primary-hover text-white font-medium rounded-lg py-3 disabled:opacity-50"
          >
            {addingToCart ? "Adding..." : "Add to cart"}
          </button>

          {/* Reviews */}
          <div className="mt-12 border-t border-gray-200 pt-8">
            <h2 className="font-display text-lg font-semibold mb-4">Reviews</h2>

            {product.reviews?.length > 0 ? (
              <div className="space-y-4 mb-8">
                {product.reviews.map((review) => (
                  <div key={review._id} className="border-b border-gray-100 pb-4">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-sm">{review.user?.name || "Anonymous"}</span>
                      <span className="text-sm text-accent">★ {review.rating}</span>
                    </div>
                    {review.comment && <p className="text-sm text-muted">{review.comment}</p>}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted mb-8">No reviews yet.</p>
            )}

            {user && (
              <form onSubmit={handleReviewSubmit} className="space-y-3">
                <select
                  value={reviewForm.rating}
                  onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                >
                  {[5, 4, 3, 2, 1].map((r) => <option key={r} value={r}>{r} stars</option>)}
                </select>
                <textarea
                  placeholder="Share your thoughts (optional)"
                  value={reviewForm.comment}
                  onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  rows={3}
                />
                <button
                  type="submit"
                  className="text-sm font-medium text-primary hover:underline"
                >
                  Submit review
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ProductDetail;