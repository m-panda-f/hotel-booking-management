import React, { useState } from "react";
import Card from "../UI/Card";
import Badge from "../UI/Badge";
import Button from "../UI/Button";

const RoomCard = ({ room, onBook }) => {
  const [activeImage, setActiveImage] = useState(0);

  const nextImage = (e) => {
    e.stopPropagation();
    setActiveImage((prev) => (prev + 1) % room.images.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setActiveImage(
      (prev) => (prev - 1 + room.images.length) % room.images.length
    );
  };

  return (
    <Card
      noPadding
      className="room-card h-100 border-0 overflow-hidden fade-in-up"
    >
      {/* 1. IMAGE SLIDER SECTION */}
      <div className="room-image-container">
        <img
          src={
            room.images && room.images.length > 0
              ? room.images[activeImage]
              : "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80"
          }
          alt={room.room_type}
          className="room-img"
        />

        {/* Dynamic Image Overlay */}
        <div className="image-overlay"></div>

        {/* Floating Badges */}
        <div className="card-floating-badges">
          <Badge type="luxury" size="sz-sm" className="shadow-sm">
            ★ {room.rating || "5.0"}
          </Badge>
        </div>

        {/* Navigation Arrows - Only visible on hover */}
        {room.images && room.images.length > 1 && (
          <div className="slider-controls">
            <button
              onClick={prevImage}
              className="slider-btn"
              aria-label="Previous"
            >
              <i className="bi bi-chevron-left"></i>
            </button>
            <button
              onClick={nextImage}
              className="slider-btn"
              aria-label="Next"
            >
              <i className="bi bi-chevron-right"></i>
            </button>
          </div>
        )}

        {/* Image Dots Indicator */}
        <div className="image-dots">
          {room.images?.map((_, idx) => (
            <span
              key={idx}
              className={`dot ${idx === activeImage ? "active" : ""}`}
            ></span>
          ))}
        </div>
      </div>

      {/* 2. CONTENT SECTION */}
      <div className="p-4 d-flex flex-column justify-content-between flex-grow-1">
        <div>
          <div className="d-flex justify-content-between align-items-start mb-3">
            <div className="pe-2">
              <h5
                className="fw-bold mb-1 text-navy text-capitalize"
                style={{ fontSize: "1.25rem" }}
              >
                {room.room_type}
              </h5>
              <div className="d-flex align-items-center gap-2">
                <i className="bi bi-geo-alt text-muted small"></i>
                <span className="text-muted extra-small fw-medium">
                  Premium Floor
                </span>
              </div>
            </div>
            <Badge type="success" size="sz-sm">
              Available
            </Badge>
          </div>

          <div className="room-features my-3 d-flex flex-wrap gap-3">
            <div className="feature-item">
              <i className="bi bi-person text-primary"></i>
              <span>2 Guests</span>
            </div>
            <div className="feature-item">
              <i className="bi bi-wifi text-primary"></i>
              <span>WiFi</span>
            </div>
            <div className="feature-item">
              <i className="bi bi-snow text-primary"></i>
              <span>AC</span>
            </div>
          </div>

          <p className="text-muted small mb-4 line-clamp">
            {room.description ||
              "Experience unparalleled luxury in our masterfully designed suites."}
          </p>
        </div>

        {/* 3. FOOTER SECTION */}
        <div className="pt-3 border-top d-flex justify-content-between align-items-center">
          <div className="price-tag">
            <span className="price-currency text-primary fw-bold">$</span>
            <span className="price-amount text-primary h3 fw-bold m-0">
              {room.price}
            </span>
            <span className="price-period text-muted">/night</span>
          </div>

          <Button
            variant="primary"
            size="md"
            className="rounded-pill px-4 fw-bold shadow-sm btn-hover-grow"
            onClick={() => onBook(room)}
          >
            Book Now
          </Button>
        </div>
      </div>

      <style>{`
        .extra-small {
          font-size: 0.7rem;
        }

        .image-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(0, 0, 0, 0) 60%,
            rgba(0, 0, 0, 0.4) 100%
          );
          pointer-events: none;
        }

        .card-floating-badges {
          position: absolute;
          top: 1rem;
          right: 1rem;
          z-index: 2;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.85rem;
          color: var(--text-muted);
          background: var(--p-blue-light);
          padding: 4px 10px;
          border-radius: 6px;
        }

        .line-clamp {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          min-height: 2.4rem;
        }

        .price-currency {
          font-size: 1.1rem;
          margin-right: 2px;
          vertical-align: top;
          margin-top: 5px;
          display: inline-block;
        }
        .price-amount {
          letter-spacing: -1px;
        }
        .price-period {
          font-size: 0.8rem;
          margin-left: 4px;
        }

        .image-dots {
          position: absolute;
          bottom: 12px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 6px;
          z-index: 2;
        }

        .dot {
          width: 6px;
          height: 6px;
          background: rgba(255, 255, 255, 0.5);
          border-radius: 50%;
          transition: var(--transition);
        }

        .dot.active {
          background: white;
          width: 15px;
          border-radius: 4px;
        }

        .btn-hover-grow {
          transition: var(--transition);
        }

        .btn-hover-grow:hover {
          transform: scale(1.05);
          box-shadow: 0 8px 15px rgba(37, 99, 235, 0.3);
        }

        .slider-btn {
          width: 36px;
          height: 36px;
          font-size: 1rem;
        }
      `}</style>
    </Card>
  );
};

export default RoomCard;
