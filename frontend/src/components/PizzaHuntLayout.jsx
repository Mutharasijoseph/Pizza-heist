import React, { useState, useRef, useEffect } from "react";
import Sidebar from "./Sidebar";
import MainContent from "./MainContent";
import Cart from "./Cart";

const PizzaHutLayout = () => {
  const [cartItems, setCartItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState("Unlimited Pizza - Offline");
  const [categoriesMain, setCategoriesMain] = useState([]);
  const [categoriesSidebar, setCategoriesSidebar] = useState([]);
  const [loading, setLoading] = useState(true);
  const mainContentRef = useRef();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/products");
        const products = await response.json();

        const grouped = products.reduce((acc, product) => {
          if (!acc[product.category]) {
            acc[product.category] = [];
          }
          acc[product.category].push({
            id: product._id,
            name: product.name,
            price: product.price,
            oldPrice: product.oldPrice,
            badge: product.badge,
          });
          return acc;
        }, {});

        const mainCategories = Object.keys(grouped).map((categoryName) => ({
          name: categoryName,
          items: grouped[categoryName],
        }));

        const sidebarCategories = Object.keys(grouped).map((categoryName) => ({
          name: categoryName,
          count: grouped[categoryName].length,
        }));

        setCategoriesMain(mainCategories);
        setCategoriesSidebar(sidebarCategories);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching products:", error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleCategoryClick = (categoryName) => {
    mainContentRef.current?.scrollToCategory(categoryName);
  };

  const addToCart = (item) => {
    const found = cartItems.find((ci) => ci.id === item.id);
    if (found) {
      setCartItems(
        cartItems.map((ci) =>
          ci.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        )
      );
    } else {
      setCartItems([...cartItems, { ...item, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, change) => {
    setCartItems(
      cartItems
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: "100vh" }}>
        <div className="spinner-border text-warning" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        background: "#ffffff",
        paddingLeft: "170px",
        paddingRight: "170px",
        paddingTop: "20px",
      }}
    >
      <div
        className="d-flex"
        style={{
          height: "calc(100vh - 20px)",
          gap: "20px",
        }}
      >
        <Sidebar
          categories={categoriesSidebar}
          activeCategory={activeCategory}
          onCategoryClick={handleCategoryClick}
        />

        <MainContent
          ref={mainContentRef}
          categories={categoriesMain}
          addToCart={addToCart}
          setActiveCategory={setActiveCategory}
        />

        <Cart
          cartItems={cartItems}
          updateQuantity={updateQuantity}
        />
      </div>
    </div>
  );
};

export default PizzaHutLayout;