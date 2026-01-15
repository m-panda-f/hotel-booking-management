import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Button from "../UI/Button";


const Navbar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const navigate = useNavigate();


  const { isAuthenticated } = useSelector((state) => state.auth);
  const user = useSelector((state) => state.auth.user?.user || state.auth.user);
  // Helper to close menu on link click
  const closeMenu = () => setIsMobileOpen(false);

  return (
    <nav className="navbar-solid">
      <div className="container-lux d-flex justify-content-between align-items-center w-100 px-4">
        {/* 1. LOGO */}
        <Link
          to="/"
          className="nav-logo text-decoration-none"
          onClick={closeMenu}
        >
          <span className="fw-bold h4 m-0 text-navy">
            Panda's  <span className="text-primary">STAY</span>
          </span>
        </Link>

        {/* 2. MOBILE TOGGLE BUTTON (Visible only on mobile) */}
        <button
          className="mobile-toggle-btn d-lg-none"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label="Toggle navigation"
        >
          <div className={`hamburger ${isMobileOpen ? "open" : ""}`}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </button>

        {/* 3. LINKS SECTION */}
        <div
          className={`nav-links-container ${
            isMobileOpen ? "mobile-active" : ""
          }`}
        >
          <div className="d-flex flex-column flex-lg-row align-items-lg-center gap-lg-4 w-100">
            <Link to="/" className="nav-item-solid" onClick={closeMenu}>
              Home
            </Link>
            <Link to="/search" className="nav-item-solid" onClick={closeMenu}>
              Browse Rooms
            </Link>

            <div className="auth-divider d-none d-lg-block"></div>

            {isAuthenticated && user ? (
              <div className="d-flex flex-column flex-lg-row align-items-lg-center gap-3">
                <Link
                  to="/history"
                  className="nav-item-solid small"
                  onClick={closeMenu}
                >
                  <i className="bi bi-clock-history me-1"></i> My Bookings
                </Link>
                <Link
                  to="/profile"
                  className="text-decoration-none"
                  onClick={closeMenu}
                >
                  <div className="user-badge d-flex align-items-center">
                    <div className="avatar-sm me-2">
                      {user.username?.charAt(0).toUpperCase()}
                    </div>
                    <span className="small fw-bold text-navy">
                      {user.username}
                    </span>
                  </div>
                </Link>
                
              </div>
            ) : (
              <div className="d-flex flex-column flex-lg-row gap-2 mt-3 mt-lg-0">
                <Button
                  variant="outline-primary"
                  size="sm"
                  onClick={() => {
                    navigate("/login");
                    closeMenu();
                  }}
                >
                  Login
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    navigate("/register");
                    closeMenu();
                  }}
                >
                  Register
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MOBILE OVERLAY (Closes menu when clicking outside) */}
      {isMobileOpen && (
        <div className="menu-overlay d-lg-none" onClick={closeMenu}></div>
      )}

      <style>{`
        .navbar-solid {
          background: #ffffff;
          height: 80px;
          display: flex;
          align-items: center;
          position: sticky;
          top: 0;
          z-index: 1000;
          box-shadow: 0 2px 15px rgba(0, 0, 0, 0.05);
        }

        /* Animated Hamburger Icon */
        .mobile-toggle-btn {
          background: none;
          border: none;
          cursor: pointer;
          padding: 10px;
          z-index: 1100;
        }

        .hamburger span {
          display: block;
          width: 25px;
          height: 3px;
          background: #0f172a;
          margin: 5px 0;
          transition: 0.4s;
          border-radius: 3px;
        }

        .hamburger.open span:nth-child(1) {
          transform: rotate(-45deg) translate(-5px, 6px);
        }
        .hamburger.open span:nth-child(2) {
          opacity: 0;
        }
        .hamburger.open span:nth-child(3) {
          transform: rotate(45deg) translate(-5px, -6px);
        }

        .nav-item-solid {
          color: #334155 !important;
          text-decoration: none;
          font-weight: 600;
          transition: 0.2s;
        }

        .avatar-sm {
          width: 32px;
          height: 32px;
          background: #0d6efd;
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8rem;
          font-weight: bold;
        }

        @media (max-width: 991px) {
          .nav-links-container {
            position: fixed;
            top: 0;
            right: 0;
            height: 100vh;
            width: 280px;
            background: white;
            padding: 100px 30px;
            display: flex;
            flex-direction: column;
            transform: translateX(100%);
            transition: transform 0.3s ease-in-out;
            z-index: 1050;
            box-shadow: -10px 0 30px rgba(0, 0, 0, 0.1);
          }

          .nav-links-container.mobile-active {
            transform: translateX(0);
          }

          .menu-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100vh;
            background: rgba(0, 0, 0, 0.4);
            z-index: 1040;
            backdrop-filter: blur(2px);
          }

          .nav-item-solid {
            font-size: 1.2rem;
            padding: 15px 0;
            border-bottom: 1px solid #f1f5f9;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
