import React, { useState } from "react";
import DatePicker, { registerLocale } from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import GlassBox from "../UI/GlassBox";
import Button from "../UI/Button";
import enGB from "date-fns/locale/en-GB";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setLoading, setRooms } from "../../redux/Slice";

registerLocale("en-GB", enGB);

const SearchBar = () => {
  const dispatch = useDispatch();

  const [dates, setDates] = useState({
    checkIn: new Date(),
    checkOut: new Date(Date.now() + 86400000),
  });
  const [roomType, setRoomType] = useState("All");

  // THE FIXED SEARCH LOGIC
  const handleSearch = async () => {
    dispatch(setLoading(true));

    // Normalize dates to midnight to avoid time-overlap bugs
    const checkInDate = new Date(dates.checkIn);
    checkInDate.setHours(0, 0, 0, 0);

    const checkOutDate = new Date(dates.checkOut);
    checkOutDate.setHours(0, 0, 0, 0);

    try {
      const payload = {
        from_date: checkInDate.toISOString(),
        to_date: checkOutDate.toISOString(),
        room_type: roomType === "All" ? null : roomType,
      };

      

      const response = await axios.post(
        "https://panda-stay-backend.onrender.com/book/avail",
        payload
      );

      // Successfully updating Redux so SearchResults.js re-renders automatically
      dispatch(setRooms(response.data));
    } catch (error) {
      console.error("Search API Error:", error);
      alert("Failed to fetch rooms. Check console.");
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleCheckInChange = (date) => {
    const newCheckOut = new Date(date);
    newCheckOut.setDate(newCheckOut.getDate() + 1);
    setDates({
      checkIn: date,
      checkOut: dates.checkOut <= date ? newCheckOut : dates.checkOut,
    });
  };

  return (
    <div className="search-widget-container fade-in-up">
      <GlassBox className="p-2 search-glass">
        <div className="row g-0 align-items-center">
          {/* CHECK IN */}
          <div className="col-lg-3 col-md-6 px-4 border-end-custom">
            <div className="d-flex align-items-center gap-2 mb-1">
              <i className="bi bi-calendar-check text-primary"></i>
              <label className="search-label m-0">Check In</label>
            </div>
            <DatePicker
              selected={dates.checkIn}
              onChange={handleCheckInChange}
              className="search-control"
              minDate={new Date()}
              dateFormat="dd MMM yyyy"
              locale="en-GB"
            />
          </div>

          {/* CHECK OUT */}
          <div className="col-lg-3 col-md-6 px-4 border-end-custom">
            <div className="d-flex align-items-center gap-2 mb-1">
              <i className="bi bi-calendar-x text-primary"></i>
              <label className="search-label m-0">Check Out</label>
            </div>
            <DatePicker
              selected={dates.checkOut}
              onChange={(date) => setDates({ ...dates, checkOut: date })}
              className="search-control"
              minDate={new Date(dates.checkIn.getTime() + 86400000)}
              dateFormat="dd MMM yyyy"
              locale="en-GB"
            />
          </div>

          {/* ROOM TYPE */}
          <div className="col-lg-3 col-md-6 px-4 border-end-md-none">
            <div className="d-flex align-items-center gap-2 mb-1">
              <i className="bi bi-door-open text-primary"></i>
              <label className="search-label m-0">Room Type</label>
            </div>
            <select
              className="search-control border-0 bg-transparent text-dark fw-bold"
              style={{ cursor: "pointer", outline: "none" }}
              value={roomType}
              onChange={(e) => setRoomType(e.target.value)}
            >
              <option value="All">All Categories</option>
              <option value="Single room">Single Room</option>
              <option value="Double room">Double Room</option>
              <option value="Delux room">Luxury Suite</option>
            </select>
          </div>

          {/* SEARCH BUTTON */}
          <div className="col-lg-3 col-md-6 p-2">
            <Button
              className="w-100 py-3 rounded-pill shadow-blue btn-search"
              onClick={handleSearch}
            >
              <i className="bi bi-search me-2"></i> Find Best Rates
            </Button>
          </div>
        </div>
      </GlassBox>
    </div>
  );
};

export default SearchBar;
