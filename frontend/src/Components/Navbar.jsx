import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping, faSignOut } from "@fortawesome/free-solid-svg-icons";
import { useNavigate, useLocation } from "react-router-dom";

const categories = [
  "beauty",
  "fragrances",
  "furniture",
  "groceries",
  "home-decoration",
  "kitchen-accessories",
  "laptops",
  "mens-shirts",
  "mens-shoes",
  "mens-watches",
  "mobile-accessories",
  "motorcycle",
  "skin-care",
  "smartphones",
  "sports-accessories",
  "sunglasses",
  "tablets",
  "tops",
  "vehicle",
  "womens-bags",
  "womens-dresses",
  "womens-jewellery",
  "womens-shoes",
  "womens-watches",
];

const categoryLabel = (category) =>
  category.split("-").map((word) => word[0].toUpperCase() + word.slice(1)).join(" ");

export default function Navbar({ getCategory, cartItemsCount, setShowCart }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState();

  useEffect(() => {
    const email = localStorage.getItem("email");
    setEmail(email);
  }, [location]);

  const handleSelectedCategory = (category) => {
    if (getCategory) getCategory(category);
  };

  const handleLogout = () => {
    const isLogout = confirm("Are you sure to logout?");
    if (isLogout) {
      localStorage.removeItem("email");
      localStorage.removeItem("name");
      navigate("/login");
    }
  };

  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom fixed-top shadow-sm py-3">
      <div className="container-fluid">
        <NavLink className="navbar-brand fw-bold text-dark" to="/">
          Shopi
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav category-list me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink
                to="/"
                className={({ isActive }) => isActive ? "nav-link active text-decoration-underline" : "nav-link text-dark"}
                onClick={() => handleSelectedCategory("all")}
              >
                All
              </NavLink>
            </li>
            {categories.slice(0, 5).map((category) => (
              <li className="nav-item" key={category}>
                <NavLink
                  to={`/category/${category}`}
                  className={({ isActive }) => isActive ? "nav-link active text-decoration-underline" : "nav-link text-dark"}
                  onClick={() => handleSelectedCategory(category)}
                >
                  {categoryLabel(category)}
                </NavLink>
              </li>
            ))}
            <li className="nav-item dropdown">
              <button
                className="nav-link dropdown-toggle text-dark"
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                More
              </button>
              <ul className="dropdown-menu">
                {categories.slice(5).map((category) => (
                  <li key={category}>
                    <NavLink
                      to={`/category/${category}`}
                      className={({ isActive }) => `dropdown-item${isActive ? " active" : ""}`}
                      onClick={() => handleSelectedCategory(category)}
                    >
                      {categoryLabel(category)}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
          <ul className="navbar-nav d-none d-md-flex align-items-center gap-3">
            {email ? (
              <>
                <li className="nav-item text-muted">{email}</li>
                <li className="nav-item">
                  <NavLink
                    to="/Myorders"
                    className={({ isActive }) => isActive ? "nav-link active text-decoration-underline" : "nav-link text-dark"}
                  >
                    My Orders
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    to="/myaccount"
                    className={({ isActive }) => isActive ? "nav-link active text-decoration-underline" : "nav-link text-dark"}
                  >
                    My Account
                  </NavLink>
                </li>
                <li
                  className="nav-item d-flex align-items-center gap-2"
                  style={{ cursor: "pointer" }}
                  onClick={() => setShowCart(true)}
                >
                  <FontAwesomeIcon icon={faCartShopping} />
                  <span>({cartItemsCount})</span>
                </li>
                <li
                  className="nav-item d-flex align-items-center gap-2"
                  style={{ cursor: "pointer" }}
                  onClick={handleLogout}
                >
                  <FontAwesomeIcon icon={faSignOut} />
                </li>
              </>
            ) : (
              <li><Link to='/login' className="text-decoration-none text-dark">Login</Link></li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
