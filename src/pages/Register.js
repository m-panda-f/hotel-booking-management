import React, { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/UI/Button";
import GlassBox from "../components/UI/GlassBox";
import axios from 'axios';
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();


  const register = async () => {
   try {
     const timestamp = Date.now().toString();
     const randomSuffix = Math.floor(1000 + Math.random() * 9000).toString();
     const id = timestamp + randomSuffix;
     const user = {
       userId: id,
       username: username,
       email: email,
       password: password,
     };
     const res = await axios.post("https://panda-stay-backend.onrender.com/user/register", { user });
     setResult(res.message);
     setUsername("");
     setPassword("");
     setEmail("");
     navigate('/login')
     setTimeout(() => {
       setResult("");
     }, 3000);
   } catch (err) {
     setResult("");
     setError(`${err.response.data.message}`);
     setTimeout(() => {
       setError("");
     }, 3000);
   }
 }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    register();
    setIsLoading(false);
  };

  return (
    <div
      className="container-lux d-flex align-items-center justify-content-center"
      style={{ minHeight: "85vh" }}
    >
      <div className="fade-in-up" style={{ width: "100%", maxWidth: "420px" }}>
        <GlassBox className="p-4 shadow-lux">
          <h2 className="text-center fw-bold mb-4">Register</h2>

          {error && (
            <div className="badge-danger p-2 mb-3 text-center small w-100 rounded">
              {error}
            </div>
          )}
          {result &&(
            <div className="badge-success p-2 mb-3 text-center small w-100 rounded">
              {result}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="search-label">Full Name</label>
              <input
                name="username"
                type="text"
                value={username}
                className="search-control border-bottom"
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label className="search-label">Email</label>
              <input
                name="email"
                type="email"
                value={email}
                className="search-control border-bottom"
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="mb-4">
              <label className="search-label">Password</label>
              <input
                name="password"
                type="password"
                value={password}
                className="search-control border-bottom"
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <Button
              type="submit"
              variant="primary"
              className="w-100 py-3 rounded-pill"
              isLoading={isLoading}
            >
              Register
            </Button>
          </form>
          <p className="text-center mt-4 small">
            Joined already?{" "}
            <Link
              to="/login"
              className="text-primary fw-bold text-decoration-none"
            >
              Sign In
            </Link>
          </p>
        </GlassBox>
      </div>
    </div>
  );
};

export default Register;
