import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import PageWrapper from "../components/layout/PageWrapper";
import GlassBox from "../components/UI/GlassBox";
import Button from "../components/UI/Button";
import { setLogin, setlogout } from "../redux/Slice";

const Profile = () => {
  // Accessing user from state.auth.user based on your slice structure
  const user = useSelector((state) => state.auth.user?.user || state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const [formData, setFormData] = useState({
    username: user?.username || "",
    email: user?.email || "",
  });

  // Keep form in sync if Redux state updates
  useEffect(() => {
    if (user) {
      setFormData({
        username: user.username,
        email: user.email,
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const startEditing = () => {
    setFormData({
      username: user?.username || "",
      email: user?.email || "",
    });
    setIsEditing(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setIsUpdating(true);
    setMessage({ type: "", text: "" });

    try {
      const response = await axios.put(
        `https://panda-stay-backend.onrender.com/user/update/${user?.userId}`,
        formData
      );

      // Update Redux + LocalStorage using your existing setLogin action
        dispatch(setLogin(response.data.user));
        

      setMessage({ type: "success", text: "Profile updated successfully!" });
      setIsEditing(false);
    } catch (err) {
      setMessage({
        type: "danger",
        text: err.response?.data?.message || "Failed to update profile.",
      });
    } finally {
      setIsUpdating(false);
    }
  };

  const handleLogout = () => {
    dispatch(setlogout());
    navigate("/login");
  };

  const handleDeleteAccount = async () => {
    try {
      await axios.delete(`https://panda-stay-backend.onrender.com/user/delete/${user?.userId}`);
      dispatch(setlogout());
      navigate("/register");
    } catch (err) {
      setMessage({ type: "danger", text: "Could not delete account." });
    }
  };

  return (
    <PageWrapper title="My Profile">
      <div className="container py-5 mt-5">
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <GlassBox className="p-4 p-md-5 shadow-lg position-relative">
              <button
                className="btn btn-outline-secondary btn-sm position-absolute top-0 end-0 m-4 rounded-pill px-3"
                onClick={handleLogout}
              >
                <i className="bi bi-box-arrow-right me-2"></i>Logout
              </button>

              <div className="text-center mb-5">
                <div
                  className="avatar-lg mx-auto mb-3 shadow-sm bg-primary text-white d-flex align-items-center justify-content-center rounded-circle fw-bold"
                  style={{ width: "90px", height: "90px", fontSize: "2.5rem" }}
                >
                  {user?.username?.charAt(0).toUpperCase()}
                </div>
                <h2 className="fw-bold text-dark mb-1">{user?.username}</h2>
                <p className="text-muted small text-uppercase">
                  Royal Stay Member
                </p>
              </div>

              {message.text && (
                <div
                  className={`alert alert-${message.type} border-0 text-center mb-4 small`}
                >
                  {message.text}
                </div>
              )}

              {!isEditing ? (
                <div className="user-details-view">
                  <div className="mb-3">
                    <label className="text-muted small fw-bold">USERNAME</label>
                    <p className="fs-5 text-dark border-bottom pb-2">
                      {user?.username}
                    </p>
                  </div>
                  <div className="mb-4">
                    <label className="text-muted small fw-bold">
                      EMAIL ADDRESS
                    </label>
                    <p className="fs-5 text-dark border-bottom pb-2">
                      {user?.email}
                    </p>
                  </div>
                  <Button
                    variant="outline-primary"
                    className="w-100 rounded-pill mb-3"
                    onClick={startEditing}
                  >
                    Edit Profile Details
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleUpdate}>
                  <div className="form-floating mb-3">
                    <input
                      type="text"
                      name="username"
                      className="form-control text-dark fw-bold"
                      value={formData.username}
                      onChange={handleChange}
                      required
                    />
                    <label>UPDATE USERNAME</label>
                  </div>

                  <div className="form-floating mb-4">
                    <input
                      type="email"
                      name="email"
                      className="form-control text-dark fw-bold"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                    <label>UPDATE EMAIL ADDRESS</label>
                  </div>

                  <div className="d-flex gap-2">
                    <Button
                      type="submit"
                      variant="primary"
                      className="flex-grow-1 py-3 rounded-pill fw-bold"
                      isLoading={isUpdating}
                    >
                      Update Profile
                    </Button>
                    <button
                      type="button"
                      className="btn btn-light rounded-pill px-4"
                      onClick={() => setIsEditing(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <hr className="my-5" />

              <div className="text-center">
                {!showDeleteConfirm ? (
                  <button
                    className="btn btn-link text-danger text-decoration-none small fw-bold"
                    onClick={() => setShowDeleteConfirm(true)}
                  >
                    Close Account Permanently
                  </button>
                ) : (
                  <div className="p-3 bg-danger-subtle rounded-4 border border-danger">
                    <p className="text-danger small fw-bold mb-3">
                      Irreversible action! All data will be lost.
                    </p>
                    <div className="d-flex gap-2 justify-content-center">
                      <button
                        className="btn btn-danger btn-sm px-4 rounded-pill"
                        onClick={handleDeleteAccount}
                      >
                        Confirm Delete
                      </button>
                      <button
                        className="btn btn-secondary btn-sm px-4 rounded-pill"
                        onClick={() => setShowDeleteConfirm(false)}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </GlassBox>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Profile;
