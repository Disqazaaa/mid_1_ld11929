import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./ProductPage.css";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(`https://dummyjson.com/products${search ? `/search?q=${search}` : ""}`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products || []);
        setLoading(false);
      });
  }, [search]);

  return (
    <div className="product-page">
      <input
        type="text"
        placeholder="Ищем ищем"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div>
          {products.map((product) => (
            <Link key={product.id} to={`/products/${product.id}`}>
              <div>
                <img src={product.thumbnail} alt={product.title} />
                <h3>{product.title}</h3>
                <p>Цена: ${product.price}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductsPage;