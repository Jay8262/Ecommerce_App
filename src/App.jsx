import { useState } from "react";
import "./App.css";
import Navbar from "./Component/Navbar/Navbar";
import Product from "./Component/Products/Product";
import Cart from "./Component/Cart/Cart";
import { products } from "./data/products";

function App() {
  const [page, setPage] = useState(1);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const productsPerPage = 5;

  // ── Search filter ──────────────────────────────────────
  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const currentProducts = filteredProducts.slice(
    (page - 1) * productsPerPage,
    page * productsPerPage
  );

  const handleSearch = (query) => {
    setSearchQuery(query);
    setPage(1); // reset to page 1 on new search
  };

  // ── Cart handlers (same logic as before) ──────────────
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const addToCart = (product) => {
    const found = cart.find((item) => item.id === product.id);
    if (found) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
    setShowCart(true);
  };

  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  return (
    <>
      <Navbar
        cartCount={cart.reduce((sum, i) => sum + i.quantity, 0)}
        setShowCart={setShowCart}
        searchQuery={searchQuery}
        setSearchQuery={handleSearch}
      />

      {showCart ? (
        <Cart
          cart={cart}
          increaseQty={increaseQty}
          decreaseQty={decreaseQty}
          setShowCart={setShowCart}
          removeFromCart={removeFromCart}
          setCart={setCart}
        />
      ) : (
        <>
          <Product
            products={currentProducts}
            addToCart={addToCart}
            searchQuery={searchQuery}
          />

          {totalPages > 1 && (
            <div className="pagination">
              <button
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
              >
                ‹ Back
              </button>

              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i + 1}
                  onClick={() => setPage(i + 1)}
                  className={page === i + 1 ? "active" : ""}
                >
                  {i + 1}
                </button>
              ))}

              <button
                onClick={() => setPage(page + 1)}
                disabled={page === totalPages}
              >
                Next ›
              </button>
            </div>
          )}
        </>
      )}
    </>
  );
}

export default App;
