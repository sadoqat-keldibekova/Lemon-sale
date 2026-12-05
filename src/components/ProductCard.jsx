import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { formatPrice } from "../data/products.js";

export default function ProductCard({ product, onOrder }) {
  return (
    <article className="product-card">
      <div className={`product-art product-art-${product.id}`}>
        <span className="product-label">{product.label}</span>
        <span className="product-emoji" aria-hidden="true">{product.icon}</span>
        <span className="product-detail">{product.detail}</span>
      </div>
      <div className="product-content">
        <div className="product-heading">
          <div>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
          </div>
          <ArrowUpRight className="product-arrow" size={18} />
        </div>
        <div className="product-buy-row">
          <strong>{formatPrice(product.price)}</strong>
          <button className="product-order" type="button" onClick={() => onOrder(product)}>
            <ShoppingBag size={15} /> Buyurtma
          </button>
        </div>
      </div>
    </article>
  );
}
