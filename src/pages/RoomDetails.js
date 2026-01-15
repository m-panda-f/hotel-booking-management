import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import PageWrapper from "../components/layout/PageWrapper";
import Button from "../components/UI/Button";
import Badge from "../components/UI/Badge";

const RoomDetails = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [room, setRoom] = useState(null);
  const [activeImg, setActiveImg] = useState(0);

  const searchParams = location.state?.searchParams || {
    checkIn: new Date().toISOString(),
    checkOut: new Date(Date.now() + 86400000).toISOString(),
  };

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const res = await axios.get(
          `https://panda-stay-backend.onrender.com/room/details/${roomId}`
        );
        setRoom(res.data);
      } catch (err) {
        console.error("Error fetching room details", err);
      }
    };
    fetchRoom();
  }, [roomId]);

  if (!room) return <div className="text-center py-5">Loading...</div>;

  const roomImages =
    room.images?.length > 0
      ? room.images
      : ["https://via.placeholder.com/800x500"];

  return (
    <PageWrapper title={room.room_type}>
      <div className="container py-5 mt-4">
        {/* BACK BUTTON - Visible on both dark/light */}
        <button
          onClick={() => navigate(-1)}
          className="btn btn-outline-secondary btn-sm mb-4"
        >
          <i className="bi bi-arrow-left"></i> Back to search
        </button>

        <div className="row g-4">
          <div className="col-lg-8">
            <div className="main-image-wrap shadow rounded-4 overflow-hidden mb-3">
              <img
                src={roomImages[activeImg]}
                className="w-100 object-fit-cover"
                style={{ height: "500px" }}
                alt="Room"
              />
            </div>

            {/* THUMBNAILS */}
            <div className="d-flex gap-2 overflow-auto mb-4 pb-2">
              {roomImages.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  className={`rounded cursor-pointer ${
                    activeImg === index ? "ring-primary" : "opacity-50"
                  }`}
                  style={{
                    width: "100px",
                    height: "70px",
                    objectFit: "cover",
                    border: activeImg === index ? "3px solid #0d6efd" : "none",
                  }}
                  onClick={() => setActiveImg(index)}
                  alt="thumb"
                />
              ))}
            </div>

            {/* DESCRIPTION SECTION - FORCED HIGH CONTRAST */}
            <div className="p-4 bg-white rounded-4 shadow-sm border">
              <h3 className="fw-bold text-dark mb-3">Room Description</h3>
              <p className="text-muted fs-5 leading-relaxed">
                {room.description}
              </p>
              <hr />
              <div className="row g-3">
                {["Wifi", "Air Conditioning", "Smart TV", "Mini Bar"].map(
                  (item) => (
                    <div
                      key={item}
                      className="col-6 col-md-4 text-dark fw-medium"
                    >
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      {item}
                    </div>
                  )
                )}
              </div>
            </div>
          </div>

          {/* BOOKING SIDEBAR - FORCED DARK BACKGROUND TO MAKE WHITE TEXT WORK */}
          <div className="col-lg-4">
            <div
              className="p-4 rounded-4 shadow-lg sticky-top"
              style={{
                top: "100px",
                backgroundColor: "#1a1a1a",
                border: "1px solid #333",
              }}
            >
              <Badge className="mb-2 bg-primary text-white">★ TOP RATED</Badge>
              <h2 className="fw-bold text-white mb-0">{room.room_type}</h2>
              <p className="text-white-50 small mb-4">Instant Confirmation</p>

              <div className="mb-4">
                <span className="h1 fw-bold text-white">${room.price}</span>
                <span className="text-white-50"> / night</span>
              </div>

              <div className="bg-dark p-3 rounded-3 mb-4 border border-secondary">
                <div className="d-flex justify-content-between text-white-50 small mb-1">
                  <span>Check-in</span>
                  <span>Check-out</span>
                </div>
                <div className="d-flex justify-content-between text-white fw-bold">
                  <span>
                    {new Date(searchParams.checkIn).toLocaleDateString()}
                  </span>
                  <span>
                    {new Date(searchParams.checkOut).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <Button
                variant="primary"
                className="w-100 py-3 rounded-pill fw-bold fs-5 shadow"
                onClick={() =>
                  navigate(`/checkout/${room.roomId}`, {
                    state: { searchParams },
                  })
                }
              >
                Reserve Now
              </Button>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default RoomDetails;
