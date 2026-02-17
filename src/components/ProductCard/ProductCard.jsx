import { Link } from "react-router-dom";
import "./ProductCard.css";

function ProductCard({ product }) {
  return (
    <Link to={`/products/${product.id}`}>
      <div>
        <img src={product.thumbnail} alt={product.title} />
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        <p>Цена: ${product.price} {discountPercentage}</p>
        <p>Рейтинг: {product.rating}</p>
        <p>Бренд: {product.brand}</p>
        <p>Категория: {product.category}</p>
      </div>
    </Link>
  );
}

export default ProductCard;

