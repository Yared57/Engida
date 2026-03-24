import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./register.css";

const Register = () => {
  const [credentials, setCredentials] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleClick = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      // Replace with your actual backend endpoint
      await axios.post("/auth/register", credentials);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register">
      <div className="rContainer">
        <h1 className="rTitle">Create Account</h1>
        <div className="rItem">
          <label>Username</label>
          <input
            type="text"
            placeholder="john_doe"
            id="username"
            onChange={handleChange}
            className="rInput"
          />
        </div>
        <div className="rItem">
          <label>Email</label>
          <input
            type="email"
            placeholder="john@gmail.com"
            id="email"
            onChange={handleChange}
            className="rInput"
          />
        </div>
        <div className="rItem">
          <label>Password</label>
          <input
            type="password"
            placeholder="password"
            id="password"
            onChange={handleChange}
            className="rInput"
          />
        </div>
        <button disabled={loading} onClick={handleClick} className="rButton">
          {loading ? "Creating account..." : "Register"}
        </button>
        {error && <span className="rError">{error}</span>}
        <p className="rLoginLink">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;