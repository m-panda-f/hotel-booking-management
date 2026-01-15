const Footer = () => {
  return (
    <footer className="footer-wrapper">
      <div className="container-lux">
        <div className="row g-5">
          {/* 1. BRAND COLUMN */}
          <div className="col-lg-4">
            <h4 className="fw-bold mb-4 text-white">
              Panda's <span style={{ color: "var(--p-blue)" }}>STAY</span>
            </h4>
            <p className="footer-description">
              Crafting unforgettable stays with world-class hospitality and
              seamless booking experiences. Elevating your travel standards
              since 2026.
            </p>
            <div className="social-links d-flex gap-3 mt-4">
              <a
                href="https://instagram.com/m_panda_f"
                className="social-icon-box"
                style={{ color: "white" }}
              >
                <i className="bi bi-instagram"></i>
              </a>
              <a href="https://x.com/" className="social-icon-box text-white">
                <i className="bi bi-twitter-x"></i>
              </a>
              <a
                href="https://www.facebook.com/"
                className="social-icon-box text-white"
              >
                <i className="bi bi-facebook"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/mohammed-faizan-b3305b299/"
                className="social-icon-box text-white"
              >
                <i className="bi bi-linkedin"></i>
              </a>
            </div>
          </div>

          {/* 2. QUICK LINKS */}
          <div className="col-6 col-lg-2">
            <h6 className="footer-heading">Explore</h6>
            <ul className="list-unstyled footer-links">
              <li>
                <a href="/search">All Rooms</a>
              </li>
              <li>
                <a href="/history">Your Bookings</a>
              </li>
            </ul>
          </div>

          {/* 3. SUPPORT */}
          <div className="col-6 col-lg-2">
            <h6 className="footer-heading">Support</h6>
            <ul className="list-unstyled footer-links">
              <li>
                <a href="/">Help Center</a>
              </li>
              <li>
                <a href="/">Terms of Service</a>
              </li>
              <li>
                <a href="/">Privacy Policy</a>
              </li>
              <li>
                <a href="/">Contact Us</a>
              </li>
            </ul>
          </div>

          {/* 4. NEWSLETTER */}
        </div>

        {/* BOTTOM SECTION */}
        <div className="footer-bottom">
          <hr className="footer-hr" />
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center py-4 gap-3">
            <span className="text-dark-50 small">
              © 2026 <strong>Panda's Stay</strong>. Developed by Mohammed
              Faizan.
            </span>
            <div className="d-flex gap-4">
              <span className="text-muted extra-small">English (US)</span>
              <span className="text-muted extra-small">USD ($)</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .footer-wrapper {
          background-color: var(--p-navy);
          padding-top: 80px;
          color: white;
        }

        .footer-description {
          color: #94a3b8;
          font-size: 0.95rem;
          line-height: 1.8;
          max-width: 320px;
        }

        .footer-heading {
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          font-size: 0.85rem;
          margin-bottom: 2rem;
          color: #f8fafc;
        }

        .footer-links li {
          margin-bottom: 12px;
        }

        .footer-links a {
          color: #94a3b8;
          text-decoration: none;
          font-size: 0.9rem;
          transition: var(--transition);
        }

        .footer-links a:hover {
          color: var(--p-blue);
          padding-left: 5px;
        }

        .social-icon-box {
          width: 40px;
          height: 40px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          text-decoration: none;
          transition: var(--transition);
        }

        .social-icon-box:hover {
          background: var(--p-blue);
          transform: translateY(-5px);
          color: white;
        }

        .newsletter-input-group {
          display: flex;
          background: rgba(255, 255, 255, 0.05);
          padding: 6px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .newsletter-control {
          background: transparent;
          border: none;
          color: white;
          padding: 10px 15px;
          width: 100%;
          outline: none;
          font-size: 0.9rem;
        }

        .newsletter-btn {
          background: var(--p-blue);
          color: white;
          border: none;
          width: 45px;
          height: 40px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition);
        }

        .newsletter-btn:hover {
          background: var(--p-blue-hover);
        }

        .footer-hr {
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          margin: 0;
        }

        .extra-small {
          font-size: 0.75rem;
        }

        @media (max-width: 768px) {
          .footer-wrapper {
            padding-top: 50px;
          }
          .footer-heading {
            margin-bottom: 1.2rem;
          }
          .newsletter-input-group {
            margin-bottom: 10px;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
