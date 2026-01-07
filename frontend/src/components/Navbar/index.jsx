import "./style.css";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo.jpg"; // ✅ Logo import

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="navbar bg-white shadow-sm fixed-top">
      <div
        className="container-fluid px-5 d-flex align-items-center justify-content-center"
        style={{ gap: "8rem" }}
      >
        {/* Logo with Image */}
        <span className="fw-bold fs-5 d-flex align-items-center gap-2">
          <img src={logo} alt="Pizza Heist Logo" className="logo-img" />
          Pizza Heist
        </span>

        {/* Search */}
        <input
          type="text"
          className="form-control search-input"
          placeholder="Search for products..."
        />

        {/* Right Menu */}
        <div className="d-flex align-items-center gap-4 navbar-items">
          <span className="d-flex align-items-center gap-2">
            <i className="bi bi-grid"></i> Categories
          </span>

          {/* ✅ CART – ONLY THIS PART UPDATED */}
          <span
            className="d-flex align-items-center gap-2"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/cart")}
          >
            <i className="bi bi-bag"></i> Cart
          </span>

          <span className="d-flex align-items-center gap-2">
            <i className="bi bi-person"></i> Account
          </span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;