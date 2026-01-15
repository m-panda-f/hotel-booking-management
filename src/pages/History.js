import React, { useState, useEffect, useCallback } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import PageWrapper from "../components/layout/PageWrapper";

const History = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Added optional chaining and better destructuring to prevent crashes
  const user = useSelector((state) => state.auth.user?.user || state.auth.user);
  const navigate = useNavigate();

  const fetchHistory = useCallback(async () => {
    if (!user?.userId) return;
    try {
      setLoading(true);
      const res = await axios.get(
        `https://panda-stay-backend.onrender.com/book/history/${user.userId}`
      );
      setBookings(res.data);
    } catch (err) {
      console.error("Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  }, [user?.userId]);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  const handleCancelBooking = async (bookingId) => {
    if (window.confirm("Are you sure you want to cancel this reservation?")) {
      try {
        await axios.delete(`https://panda-stay-backend.onrender.com/book/delete/${bookingId}`);
        // UI update: remove cancelled booking
        setBookings((prev) => prev.filter((b) => b.bookingId !== bookingId));
      } catch (err) {
        alert("Failed to cancel booking. Please try again.");
      }
    }
  };

  // Compare check-in date to current time
  const isUpcoming = (fromDate) => new Date(fromDate) > new Date();

  return (
    <PageWrapper title="My Bookings">
      <div className="container py-5 mt-4">
        <div className="d-flex justify-content-between align-items-center mb-5">
          <h2 className="fw-bold text-dark mb-0 h1">Booking History</h2>
          <span className="badge bg-primary rounded-pill px-4 py-2 shadow-sm">
            {bookings.length}{" "}
            {bookings.length === 1 ? "Reservation" : "Reservations"}
          </span>
        </div>

        {loading ? (
          <div className="text-center py-5 my-5">
            <div className="spinner-luxury"></div>
            <p className="mt-3 text-dark-50">Retrieving your stays...</p>
          </div>
        ) : bookings.length > 0 ? (
          <div className="row g-4">
            {bookings.map((booking) => {
              const upcoming = isUpcoming(booking.from_date);

              return (
                <div key={booking._id} className="col-12 animate-fade-in">
                  <div className="bg-white rounded-4 shadow-lg overflow-hidden d-flex flex-column flex-md-row border-0 border-start border-primary border-5">
                    <div className="p-4 flex-grow-1">
                      <div className="row align-items-center">
                        {/* Status & ID */}
                        <div className="col-md-3 border-end-md">
                          <p className="text-primary mb-1 fw-bold small letter-spacing-1">
                            CONFIRMATION: {booking.bookingId}
                          </p>
                          <h5 className="fw-bold text-dark mb-2">
                            {booking.roomType || `Room #${booking.roomId}`}
                          </h5>
                          {upcoming ? (
                            <span className="badge bg-success-subtle text-success px-3">
                              Upcoming
                            </span>
                          ) : (
                            <span className="badge bg-light text-muted px-3">
                              Completed
                            </span>
                          )}
                        </div>

                        {/* Dates */}
                        <div className="col-md-4 px-md-4 mt-3 mt-md-0">
                          <div className="d-flex align-items-center gap-3">
                            <div>
                              <small className="text-muted d-block text-uppercase fw-bold">
                                Check-in
                              </small>
                              <span className="text-dark fw-bold fs-5">
                                {new Date(booking.from_date).toLocaleDateString(
                                  undefined,
                                  {
                                    month: "short",
                                    day: "numeric",
                                    year: "numeric",
                                  }
                                )}
                              </span>
                            </div>
                            <i className="bi bi-arrow-right text-muted fs-4"></i>
                            <div>
                              <small className="text-muted d-block text-uppercase fw-bold">
                                Check-out
                              </small>
                              <span className="text-dark fw-bold fs-5">
                                {new Date(booking.to_date).toLocaleDateString(
                                  undefined,
                                  {
                                    month: "short",
                                    day: "numeric",
                                    year: "numeric",
                                  }
                                )}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Price */}
                        <div className="col-md-2 text-md-center mt-3 mt-md-0">
                          <small className="text-muted d-block text-uppercase fw-bold">
                            Amount Paid
                          </small>
                          <span className="h4 fw-bold text-dark mb-0">
                            ${booking.totalPrice}
                          </span>
                        </div>

                        {/* Actions */}
                        <div className="col-md-3 text-md-end mt-3 mt-md-0">
                          {upcoming && (
                            <button
                              className="btn btn-outline-danger btn-sm rounded-pill px-4 fw-bold"
                              onClick={() =>
                                handleCancelBooking(booking.bookingId)
                              }
                            >
                              Cancel Stay
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* EMPTY STATE */
          <div className="empty-history-box text-center py-5 rounded-4">
            <i className="bi bi- suitcase-lg text-white-50 display-1 mb-4"></i>
            <h3 className="text-white fw-bold">No reservations yet</h3>
            <p
              className="text-white-50 mb-4 mx-auto"
              style={{ maxWidth: "400px" }}
            >
              Your future luxury escapes will appear here. Ready to start your
              journey?
            </p>
            <button
              className="btn btn-primary px-5 py-3 rounded-pill fw-bold"
              onClick={() => navigate("/")}
            >
              Explore Available Suites
            </button>
          </div>
        )}
      </div>

      <style>{`
        .border-end-md {
          border-right: 1px solid #eee;
        }
        @media (max-width: 768px) {
          .border-end-md {
            border-right: none;
          }
        }

        .empty-history-box {
          background: rgba(255, 255, 255, 0.05);
          border: 2px dashed rgba(255, 255, 255, 0.1);
        }

        .letter-spacing-1 {
          letter-spacing: 1px;
        }
      `}</style>
    </PageWrapper>
  );
};

export default History;
