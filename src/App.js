import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import History from "./pages/History";
import SearchResults from "./pages/SearchResults";
import Footer from "./components/layout/Footer";
import AddRoom from "./pages/AddRoom";
import RoomDetails from "./pages/RoomDetails";
import Checkout from "./pages/CheckOut";
import Profile from "./pages/ProfilePage";

function App() {
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <div className="app-container">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/details/:roomId" element={<RoomDetails />} />

        {/* Manual Protection: If user exists, show page. If not, redirect to login. */}
        <Route
          path="/history"
          element={isAuthenticated ? <History /> : <Navigate to="/login" />}
        />
        <Route
          path="/profile"
          element={isAuthenticated ? <Profile /> : <Navigate to="/login" />}
        />
        <Route
          path="/add_room"
          element={isAuthenticated ? <AddRoom /> : <Navigate to="/login" />}
        />
        <Route
          path="/checkout/:roomId"
          element={isAuthenticated ? <Checkout /> : <Navigate to="/login" />}
        />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
