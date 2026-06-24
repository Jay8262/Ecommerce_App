import "./Navbar.css";

const Navbar = ({ cartCount, setShowCart, searchQuery, setSearchQuery }) => {
  return (
    <div className="navbar">
      {/* Logo */}
      <h1 className="logo" onClick={() => setShowCart(false)}>
        Ecommerce<span className="logo-dot">.</span>
      </h1>

      {/* ✅ NEW: Search bar */}
      <div className="search-wrap">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          className="search-input"
          placeholder="Search products, categories..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button
            className="search-clear"
            onClick={() => setSearchQuery("")}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      {/* Cart */}
      <div className="nav-links">
        <h2 className="nav-item">Wishlist</h2>
        <h2 className="nav-item cart-trigger" onClick={() => setShowCart(true)}>
          🛒 Cart
          {cartCount > 0 && (
            <span className="cart-badge">{cartCount}</span>
          )}
        </h2>
      </div>
    </div>
  );
};

export default Navbar;
