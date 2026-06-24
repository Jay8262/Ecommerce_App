import "./Product.css";

const Product = ({ products, addToCart, searchQuery }) => {
  // ── No results state ───────────────────────────────────
  if (products.length === 0) {
    return (
      <div className="no-results">
        <p className="no-results-icon">🔍</p>
        <h3>No products found for "{searchQuery}"</h3>
        <p>Try a different keyword or browse all products.</p>
      </div>
    );
  }

  return (
    <div className="product-section">
      {products.map((item) => (
        <div className="product-card" key={item.id}>
          <div className="product-img-wrap">
            <img src={item.image} className="image" alt={item.name} />
          </div>

          <div className="product-info">
            <p className="product-category">{item.category || "General"}</p>
            <h3 className="product-name">{item.name}</h3>
            <h4 className="product-price">
              ₹{item.price.toLocaleString("en-IN")}
            </h4>
          </div>

          <button className="cart-btn" onClick={() => addToCart(item)}>
            + Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default Product;
