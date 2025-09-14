
import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { products } from "../pages/pages/productData";

const ProductList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [keyword, setKeyword] = useState("");
  useEffect(() => {
    setKeyword(searchParams.get("search") || "");
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (keyword.trim()) {
      setSearchParams({ search: keyword });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="product-list">
      <h2>Danh sách sản phẩm</h2>
      <form onSubmit={handleSearch} style={{ marginBottom: 24 }}>
        <input
          type="text"
          placeholder="Tìm kiếm sản phẩm..."
          value={keyword}
          onChange={e => setKeyword(e.target.value)}
          style={{ padding: 8, width: 220, marginRight: 8 }}
        />
        <button type="submit">Search</button>
      </form>
      <div className="products">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p className="price">Giá: {product.price.toLocaleString()}</p>
            <Link to={`/products/${product.id}`}>Xem chi tiết</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;