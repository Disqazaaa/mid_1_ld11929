import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import "./ProductDetailsPage.css";

function ProductDetailsPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <p>Загрузка...</p>;
  }

  if (!product) {
    return <p>Продукт не найден</p>;
  }

  return (
    <div className="product-details-page">
      <Link to="/">Назад к продуктам</Link>
      <div class name="product-image">
        <img src={product.thumbnail} alt={product.title} />
      </div>
      <h1>{product.title}</h1>
      <p>{product.description}</p>
      <p>Цена: ${product.price}</p>
      <p>Скидка: {product.discountPercentage}%</p>
      <p>Рейтинг: {product.rating}</p>
      <p>В наличии: {product.stock}</p>
      <p>Бренд: {product.brand}</p>
      <p>Категория: {product.category}</p>
      <p>Вес: {product.weight || "N/A"}</p>
      <p>Доступность: {product.availabilityStatus || "В наличии"}</p>
    </div>
  );
}

export default ProductDetailsPage;