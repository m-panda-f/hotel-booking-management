
import PageWrapper from "../components/layout/PageWrapper";


const Home = () => {
  return (
    <PageWrapper title="Home">
      <div className="home-container">
        {/* --- HERO SECTION --- */}
        <section
          className="hero-section position-relative d-flex align-items-center justify-content-center"
          style={{
            minHeight: "100vh",
            background:
              "linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=80') center/cover no-repeat",
          }}
        >
          <div className="container text-center">
            <div className="hero-content mb-5 fade-in-up">
              <h6
                className="text-primary fw-bold text-uppercase mb-3"
                style={{ letterSpacing: "3px" }}
              >
                Welcome to Royal Stay
              </h6>
              <h1 className="display-1 fw-bold text-white mb-4">
                Experience Luxury <br /> Beyond Boundaries
              </h1>
              <p
                className="lead text-white-50 mx-auto mb-5"
                style={{ maxWidth: "800px", fontSize: "1.25rem" }}
              >
                Book your stay at the world's most luxurious destinations.
                Unmatched comfort and world-class amenities await you.
              </p>
            </div>

            
          </div>

          {/* BACKGROUND DECORATIVE ELEMENTS */}
          <div className="position-absolute bottom-0 start-0 w-100 p-4 d-flex justify-content-center">
            <div className="text-white-50 small animate-bounce">
              <span className="d-block mb-1">Scroll to Explore</span>
              <i className="bi bi-chevron-down fs-4"></i>
            </div>
          </div>
        </section>
      </div>

      <style>{`
        .hero-section {
          overflow: hidden;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-bounce {
          animation: bounce 2s infinite;
        }

        @keyframes bounce {
          0%,
          20%,
          50%,
          80%,
          100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-10px);
          }
          60% {
            transform: translateY(-5px);
          }
        }

        /* Responsive adjustments */
        @media (max-width: 768px) {
          .display-1 {
            font-size: 3rem;
          }
          .hero-section {
            min-height: 100vh;
            padding-top: 80px;
          }
        }
      `}</style>
    </PageWrapper>
  );
};

export default Home;
