import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import PageWrapper from "../components/layout/PageWrapper";
import SearchBar from "../components/widgets/SearchBar";
import RoomCard from "../components/widgets/RoomCard";
import { setRooms, setLoading } from "../redux/Slice";

const SearchResults = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Ensuring we access the correct state path
  const { rooms, loading } = useSelector((state) => state.auth);

  useEffect(() => {
    // Only fetch all if no rooms exist (avoids overwriting active search results)
    if (!rooms || rooms.length === 0) {
      fetchAllRooms();
    }
  }, []);

  const fetchAllRooms = async () => {
    dispatch(setLoading(true));
    try {
      const response = await axios.get(`https://panda-stay-backend.onrender.com/room/all`);
      dispatch(setRooms(response.data));
    } catch (error) {
      console.error("Failed to fetch all rooms", error);
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleSearch = async (searchParams) => {
    dispatch(setLoading(true));
    try {
      const response = await axios.post("https://panda-stay-backend.onrender.com/room/avail", {
        from_date: searchParams.checkIn,
        to_date: searchParams.checkOut,
        room_type: searchParams.roomType === "All" ? null : searchParams.roomType,
      });
      dispatch(setRooms(response.data));
    } catch (error) {
      console.error("Search failed", error);
      dispatch(setRooms([])); // Clear results on error for visibility
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleViewRoom = (roomId) => {
    navigate(`/details/${roomId}`);
  };

  return (
    <PageWrapper title="Luxury Suites">
      {/* Search Header - Forced Navy for Contrast */}
      <div className="py-5 mb-5 shadow-sm" style={{ backgroundColor: "#0f172a", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
        <div className="container-lux">
          <SearchBar onSearch={handleSearch} />
        </div>
      </div>

      <div className="container-lux py-4">
        {/* Results Header */}
        <div className="mb-5 d-flex justify-content-between align-items-end">
          <div>
            <h2 className="fw-bold text-white mb-1">Available Accommodations</h2>
            <p className="text-white-50 mb-0">
              Handpicked premium rooms for your comfort.
            </p>
          </div>
          <div className="text-end">
             <span className="badge bg-primary px-3 py-2 rounded-pill">
                {rooms?.length || 0} Results
             </span>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-5 my-5">
            <div className="spinner-luxury"></div>
            <p className="mt-4 text-white-50 letter-spacing-1 fw-bold">CURATING CATALOG...</p>
          </div>
        ) : (
          <div className="row g-4">
            {rooms && rooms.length > 0 ? (
              rooms.map((room) => (
                <div className="col-md-6 col-lg-4 animate-fade-in" key={room.roomId || room._id}>
                  <RoomCard
                    room={room}
                    onBook={() => handleViewRoom(room.roomId)}
                  />
                </div>
              ))
            ) : (
              /* EMPTY STATE */
              <div className="col-12">
                <div className="p-5 text-center rounded-4 border border-secondary border-dashed" style={{ backgroundColor: "rgba(255,255,255,0.02)" }}>
                  <i className="bi bi-search text-primary display-1 mb-4"></i>
                  <h3 className="text-white fw-bold">No Rooms Available</h3>
                  <p className="text-white-50 mb-4 mx-auto" style={{ maxWidth: "400px" }}>
                    We couldn't find any rooms matching your current filters. Try changing dates or room types.
                  </p>
                  <button className="btn btn-outline-primary rounded-pill px-5" onClick={fetchAllRooms}>
                    Show All Rooms
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        .letter-spacing-1 { letter-spacing: 2px; }
        .border-dashed { border-style: dashed !important; }
        .spinner-luxury {
          width: 50px; height: 50px;
          border: 3px solid rgba(255,255,255,0.1);
          border-top: 3px solid #0d6efd;
          border-radius: 50%;
          display: inline-block;
          animation: spin 1s linear infinite;
        }
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
      `}</style>
    </PageWrapper>
  );
};

export default SearchResults;