import React, { useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import Button from "../components/UI/Button";
import GlassBox from "../components/UI/GlassBox";

const AddRoom = () => {
  const { user } = useSelector((state) => state.auth);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [imageArray, setImageArray] = useState([]);

  const [formData, setFormData] = useState({
    roomId: "",
    room_type: "", // Will now be "Single room", "Double room", or "Delux room"
    price: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    if (imageArray.length + files.length > 6) {
      setMessage({ type: "danger", text: "Maximum 6 images allowed." });
      return;
    }

    files.forEach((file) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const MAX_WIDTH = 800;
          const scaleSize = MAX_WIDTH / img.width;
          canvas.width = MAX_WIDTH;
          canvas.height = img.height * scaleSize;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const optimizedString = canvas.toDataURL("image/jpeg", 0.7);
          setImageArray((prev) => [...prev, optimizedString]);
        };
      };
    });
    e.target.value = "";
  };

  const removeImage = (index) => {
    setImageArray(imageArray.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (imageArray.length === 0) {
      setMessage({ type: "danger", text: "Please upload at least 1 image." });
      return;
    }

    setIsLoading(true);
    const roomData = {
      adminId: user?.userId || 101,
      roomId: Number(formData.roomId),
      room_type: formData.room_type,
      price: Number(formData.price),
      images: imageArray,
      description: formData.description,
    };

    try {
      await axios.post("https://panda-stay-backend.onrender.com/room/create", roomData);
      setMessage({ type: "success", text: "Property listed successfully!" });
      setFormData({ roomId: "", room_type: "", price: "", description: "" });
      setImageArray([]);
    } catch (err) {
      setMessage({
        type: "danger",
        text: err.response?.data?.message || "Error creating room",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container py-5 mt-5">
      <div className="row justify-content-center">
        <div className="col-lg-8 col-xl-7">
          <GlassBox className="p-4 p-md-5 auth-card fade-in">
            <div className="text-center mb-5">
              <h2 className="fw-bold text-dark mb-2">List Your Property</h2>
              <div className="header-line mx-auto"></div>
              <p className="text-muted mt-3">
                Select your room category and add premium photos to attract
                guests.
              </p>
            </div>

            {message.text && (
              <div
                className={`alert alert-${message.type} border-0 shadow-sm text-center mb-4`}
              >
                {message.text}
              </div>
            )}

            <form onSubmit={handleSubmit} className="custom-form">
              <div className="row g-4">
                {/* ROOM TYPE SELECT - MATCHES YOUR SEARCH COMPONENT */}
                <div className="col-12">
                  <div className="form-floating custom-input">
                    <select
                      name="room_type"
                      id="room_type"
                      className="form-select"
                      value={formData.room_type}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>
                        Select Room Category
                      </option>
                      <option value="Single room">Single Room</option>
                      <option value="Double room">Double Room</option>
                      <option value="Delux room">DePanda's  Suite</option>
                    </select>
                    <label htmlFor="room_type">PROPERTY CATEGORY</label>
                  </div>
                </div>

                {/* ROOM ID & PRICE */}
                <div className="col-md-6">
                  <div className="form-floating custom-input">
                    <input
                      type="number"
                      name="roomId"
                      id="roomId"
                      placeholder="ID"
                      className="form-control"
                      value={formData.roomId}
                      onChange={handleChange}
                      required
                    />
                    <label htmlFor="roomId">UNIQUE ROOM ID</label>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="form-floating custom-input">
                    <input
                      type="number"
                      name="price"
                      id="price"
                      placeholder="Price"
                      className="form-control"
                      value={formData.price}
                      onChange={handleChange}
                      required
                    />
                    <label htmlFor="price">PRICE PER NIGHT ($)</label>
                  </div>
                </div>

                {/* DESCRIPTION */}
                <div className="col-12">
                  <div className="form-floating custom-input">
                    <textarea
                      name="description"
                      id="description"
                      placeholder="Description"
                      className="form-control"
                      style={{ height: "120px" }}
                      value={formData.description}
                      onChange={handleChange}
                      required
                    ></textarea>
                    <label htmlFor="description">AMENITIES & DESCRIPTION</label>
                  </div>
                </div>

                {/* IMAGE UPLOAD SECTION */}
                <div className="col-12">
                  <div className="image-upload-wrapper p-4 text-center">
                    <input
                      type="file"
                      id="file-upload"
                      hidden
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={imageArray.length >= 6}
                    />
                    <label htmlFor="file-upload" className="upload-label">
                      <div className="upload-icon-box mx-auto mb-2">
                        <i className="bi bi-camera-fill text-primary h2"></i>
                      </div>
                      <p className="mb-0 fw-bold text-dark">
                        Add High-Quality Photos
                      </p>
                      <p className="small text-muted">
                        Up to 6 images ({imageArray.length}/6)
                      </p>
                    </label>

                    {imageArray.length > 0 && (
                      <div className="d-flex flex-wrap justify-content-center gap-3 mt-4">
                        {imageArray.map((base64, index) => (
                          <div key={index} className="preview-container">
                            <img
                              src={base64}
                              alt="preview"
                              className="shadow-sm"
                            />
                            <button
                              type="button"
                              onClick={() => removeImage(index)}
                              className="remove-btn shadow"
                            >
                              <i className="bi bi-x-lg"></i>
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* SUBMIT */}
                <div className="col-12 mt-5">
                  <Button
                    type="submit"
                    variant="primary"
                    className="w-100 py-3 fs-5 fw-bold rounded-pill shadow-blue"
                    isLoading={isLoading}
                  >
                    Publish Property Listing
                  </Button>
                </div>
              </div>
            </form>
          </GlassBox>
        </div>
      </div>

      <style>{`
        .header-line {
          width: 50px;
          height: 4px;
          background: #2563eb;
          border-radius: 2px;
        }

        /* Inside your <style> block, replace those sections with this: */

        .custom-input .form-control,
        .custom-input .form-select {
          background: rgba(
            255,
            255,
            255,
            0.9
          ); /* Increased opacity so black text is readable */
          border: 1px solid rgba(0, 0, 0, 0.1);
          color: #000000 !important; /* THIS MAKES THE TEXT BLACK */
          padding: 1.5rem 1rem 0.5rem;
          height: 65px;
          border-radius: 12px;
          font-weight: 500;
        }

        /* Ensure the dropdown options are also readable */
        .custom-input .form-select option {
          background: #ffffff;
          color: #000000;
        }

        /* Adjust the floating label color so it doesn't clash with black text */
        .custom-input label {
          color: #4b5563; /* Darker gray for the label */
          font-weight: 600;
          font-size: 0.75rem;
          letter-spacing: 0.5px;
        }

        /* Image Upload Box */
        .image-upload-wrapper {
          border: 2px dashed rgba(255, 255, 255, 0.15);
          border-radius: 16px;
          background: rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }

        .upload-icon-box {
          width: 60px;
          height: 60px;
          background: rgba(37, 99, 235, 0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .preview-container {
          position: relative;
          width: 90px;
          height: 90px;
        }
        .preview-container img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 12px;
          border: 2px solid rgba(255, 255, 255, 0.1);
        }

        .remove-btn {
          position: absolute;
          top: -10px;
          right: -10px;
          background: #ef4444;
          color: white;
          border: none;
          border-radius: 50%;
          width: 26px;
          height: 26px;
          font-size: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.2s;
        }
        .remove-btn:hover {
          transform: scale(1.1);
        }

        .shadow-blue {
          box-shadow: 0 8px 25px rgba(37, 99, 235, 0.3);
        }
        .fade-in {
          animation: fadeIn 0.6s ease-out;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default AddRoom;
