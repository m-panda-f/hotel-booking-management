import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/UI/Button";
import GlassBox from "../components/UI/GlassBox";
import axios from 'axios'
import { useDispatch } from "react-redux";
import { setLogin } from "../redux/Slice";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
 
  const navigate = useNavigate();
  const login = async () => {
    
    try {
      const user = {
        username: username,
        password: password,
      };
      dispatch(setLogin(user));
      const res = await axios.post(
        "https://panda-stay-backend.onrender.com/user/login",
        { user }
      );
      setResult(res.message);
      await getuser();
      setUsername("");
      setPassword("");
      navigate("/");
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

  const getuser = async () => {
    try {
      const res = await axios.get(
        `https://panda-stay-backend.onrender.com/user/${username}`
      );
      dispatch(setLogin(res.data));

    } catch (err) {
      console.log(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    login();
    setIsLoading(false);
  };
  

  return (
    <div
      className="container-lux d-flex align-items-center justify-content-center"
      style={{ minHeight: "85vh" }}
    >
      <div className="fade-in-up" style={{ width: "100%", maxWidth: "420px" }}>
        <GlassBox className="p-4 shadow-lux">
          <h2 className="text-center fw-bold mb-4">Sign In</h2>

          {error && (
            <div className="badge-danger p-2 mb-3 text-center small w-100 rounded">
              {error}
            </div>
          )}
          {result && (
            <div className="badge-danger p-2 mb-3 text-center small w-100 rounded">
              {result}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="search-label">Email</label>
              <input
                type="text"
                className="search-control border-bottom"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className="mb-4">
              <label className="search-label">Password</label>
              <input
                type="password"
                className="search-control border-bottom"
                value={password}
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
              Login
            </Button>
          </form>
          <p className="text-center mt-4 small">
            New here?{" "}
            <Link
              to="/register"
              className="text-primary fw-bold text-decoration-none"
            >
              Create Account
            </Link>
          </p>
        </GlassBox>
      </div>
    </div>
  );
};

export default Login;
