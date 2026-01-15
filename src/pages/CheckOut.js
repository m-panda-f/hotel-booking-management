import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import axios from "axios";
import PageWrapper from "../components/layout/PageWrapper";
import Button from "../components/UI/Button";

const Checkout = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector((state) => state.auth.user);

  const [room, setRoom] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const [checkIn, setCheckIn] = useState(
    location.state?.searchParams?.checkIn ||
      new Date().toISOString().split("T")[0]
  );
  const [checkOut, setCheckOut] = useState(
    location.state?.searchParams?.checkOut ||
      new Date(Date.now() + 86400000).toISOString().split("T")[0]
  );

  const [uniqueId] = useState(
    Date.now().toString() + Math.floor(1000 + Math.random() * 9000).toString()
  );

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const res = await axios.get(
          `https://panda-stay-backend.onrender.com/room/details/${roomId}`
        );
        setRoom(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchRoom();
  }, [roomId]);

  const calculateNights = () => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  };

  const nightCount = calculateNights();
  const totalAmount = room ? nightCount * room.price : 0;

  const handleFinalConfirm = async () => {
    if (!user) {
      alert("Please login first");
      return;
    }
    if (nightCount <= 0) {
      alert("Please select a valid checkout date");
      return;
    }

    const payload = {
      bookingId: uniqueId,
      userId: user.userId,
      guest_name: user.username,
      from_date: checkIn,
      to_date: checkOut,
      
    };

    try {
      setIsLoading(true);
      await axios.post(`https://panda-stay-backend.onrender.com/book/book/${roomId}`, {payload});
      alert("Booking Confirmed!");
      navigate("/history");
    } catch (err) {
      console.log(err)
      alert(err.response.data.message );
    } finally {
      setIsLoading(false);
    }
  };

  if (!room) return <div className="text-center py-5">Loading...</div>;

  return (
    <PageWrapper>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="row g-0 shadow-lg rounded-4 overflow-hidden bg-white">
              <div className="col-md-7 p-5">
                <h2 className="fw-bold mb-4 text-dark">Confirm Your Stay</h2>

                <div className="row g-3 mb-4">
                  <div className="col-6">
                    <label className="form-label small fw-bold text-muted">
                      CHECK-IN
                    </label>
                    <input
                      type="date"
                      className="form-control form-control-lg border-2"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                    />
                  </div>
                  <div className="col-6">
                    <label className="form-label small fw-bold text-muted">
                      CHECK-OUT
                    </label>
                    <input
                      type="date"
                      className="form-control form-control-lg border-2"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                    />
                  </div>
                </div>

                <div className="guest-info p-3 rounded-3 bg-light border mb-4 text-dark">
                  <h6 className="fw-bold mb-1">Guest Details</h6>
                  <p className="mb-0">
                    Name: <span className="fw-medium">{user?.username}</span>
                  </p>
                  <p className="mb-0">
                    Email: <span className="fw-medium">{user?.email}</span>
                  </p>
                </div>

                <div className="d-flex gap-3">
                  <Button
                    className="flex-grow-1 py-3 rounded-3"
                    onClick={handleFinalConfirm}
                    isLoading={isLoading}
                    disabled={nightCount <= 0}
                  >
                    Confirm Booking
                  </Button>
                  <button
                    className="btn btn-outline-secondary px-4"
                    onClick={() => navigate(-1)}
                  >
                    Back
                  </button>
                </div>
              </div>

              <div className="col-md-5 bg-dark p-5 text-white d-flex flex-column justify-content-between">
                <div>
                  <h4 className="fw-bold mb-4 text-primary">Summary</h4>
                  <div className="mb-4">
                    <img
                      src={room.images[0]}
                      className="rounded-3 w-100 mb-3"
                      style={{ height: "150px", objectFit: "cover" }}
                      alt="room"
                    />
                    <h5 className="mb-1">{room.room_type}</h5>
                    <p className="text-white-50 small">
                      Booking ID: {uniqueId}
                    </p>
                  </div>

                  <div className="border-top border-secondary pt-3 mt-3">
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-white-50">
                        ${room.price} x {nightCount} nights
                      </span>
                      <span>${totalAmount}</span>
                    </div>
                  </div>
                </div>

                <div className="border-top border-primary pt-3 mt-auto">
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="h5 mb-0">Total</span>
                    <span className="h3 fw-bold text-primary mb-0">
                      ${totalAmount}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Checkout;
