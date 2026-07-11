import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  const isLowStock = product.stock > 0 && product.stock <= (product.lowStockThreshold || 5);
  const isOutOfStock = product.stock === 0;

  return (
    <Link
      to={`/products/${product.slug}`}
      className="group block bg-white rounded-xl border border-gray-200 overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1"
    >
      <div className="relative aspect-square bg-gray-100 overflow-hidden">
        {product.images?.[0] ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-300 font-display text-sm">
            No image
          </div>
        )}

        {isLowStock && !isOutOfStock && (
          <div className="absolute top-3 -right-8 rotate-45 bg-accent text-ink text-xs font-semibold px-8 py-1">
            Almost gone
          </div>
        )}

        {isOutOfStock && (
          <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
            <span className="text-sm font-medium text-muted">Out of stock</span>
          </div>
        )}
      </div>

      <div className="p-4">
        <p className="text-xs text-muted mb-1">{product.category?.name}</p>
        <h3 className="font-medium text-ink line-clamp-1">{product.name}</h3>
        <div className="flex items-center justify-between mt-2">
          <span className="font-display font-semibold text-lg">₹{product.price}</span>
          {product.numReviews > 0 && (
            <span className="text-xs text-muted">★ {product.averageRating} ({product.numReviews})</span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;