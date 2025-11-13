import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:9090/api/auth/login";

function LoginScreen() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [hover, setHover] = useState(false); 

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) navigate("/");
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const response = await axios.post(API_URL, formData);
      const { token, category } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("mail", formData.email);
      localStorage.setItem("category", category);

      alert("Login successful!");

      if (category === "student") navigate("/student");
      else if (category === "warden") navigate("/warden");
      else if (category === "hod") navigate("/headofdepartment");
      else setError("Unknown user category");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed! Check your credentials.");
    }
  };

  return (
    <>
    <nav style={navBar}>
      <h2 style={logo}>SignSecure</h2>
      <div style={navLinks}>
        <span style={link} onClick={() => navigate("/")}>Home</span>
        <span style={link} onClick={() => navigate("/registration")}>Registration</span>
       
      </div>
    </nav>
    <div style={outerContainer}>
     
      <div style={leftPanel}>
        <div style={overlay}></div>
      </div>

     
      <div style={rightPanel}>
        <form style={formContainer} onSubmit={handleLogin}>
          <h2 style={title}>Login</h2>

          {error && <p style={{ color: "red", marginBottom: "12px" }}>{error}</p>}

          <input
            type="email"
            name="email"
            placeholder="Email address"
            value={formData.email}
            onChange={handleChange}
            style={input}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            style={input}
          />

          {}
          <button
            type="submit"
            style={{
              ...button,
              opacity: hover ? 0.9 : 1,
              transform: hover ? "translateY(-5px)" : "translateY(0)",
              boxShadow: hover
                ? "0 6px 12px #5C7C89 "
                : "0 3px 6px rgba(0, 0, 0, 0.2)",
            }}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            Login
          </button>

          <p style={signinText}>
            Don't have an account?{" "}
            <span
              style={{ color: "#5C7C89", cursor: "pointer" }}
              onClick={() => navigate("/Registration")}
            >
              Sign Up →
            </span>
          </p>
        </form>
      </div>
    </div>
    </>
    
  );
}
const navBar = {
  width: "100%",
  backgroundColor: "transparent",
  color: "#fff",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "10px 40px",
  position: "fixed",
  top: 0,
  left: 0,
  zIndex: 1000,
  boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
};

const logo = {
  background: "linear-gradient(90deg, #00d4ff, #5C7C89)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",

  fontSize: "25px",
  fontWeight: "600",
  letterSpacing: "1px",
};

const navLinks = {
  display: "flex",
  gap: "25px",
};

const link = {
  color: "#00d4ff",
  textDecoration: "none",
  cursor: "pointer",
  transition: "color 0.3s",
};

link[":hover"] = {
  color: "#5C7C89",
};

const outerContainer = {
  display: "flex",
  height: "100vh",
  width: "100%",
  overflow: "hidden",
  fontFamily: "Poppins, sans-serif",
  boxSizing: "border-box",
  backgroundColor: "#f7f7f9",
  position: "relative",
};

const leftPanel = {
  flex: 1,
  backgroundImage: "url('/reg.jpg')",
  // border:"2px solid #90afbbff",
  backgroundSize: "cover",
  backgroundPosition: "center",
  position: "relative",
  zIndex: 1,
};

const overlay = {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: "linear-gradient(135deg, #0114259c, #0114258f)",
  zIndex: 2,
};

const rightPanel = {
  flex: 1,
  backgroundColor: "#011425",
  boxShadow:"0 4px 8px #242424, 0 8px 16px #242424, 0 16px 24px #242424",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "40px",
  position: "relative",
  zIndex: 3,
  marginLeft: "auto",
  maxWidth: "450px",
};

const formContainer = {
  width: "100%",
  maxWidth: "350px",
  display: "flex",
  flexDirection: "column",
  textAlign: "left",
};

const title = {
  fontSize: "28px",
  marginBottom: "20px",
  fontWeight: "600",
  color: "#fff",
  marginTop: "40px",
};

const input = {
  marginBottom: "12px",
  padding: "12px",
  borderRadius: "10px",
  border: "1px solid #011425",
  fontSize: "14px",
  outline: "none",
  transition: "border-color 0.3s ease",
};

const button = {
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #5C7C89",
  background: "linear-gradient(135deg, #011425, #1F4959)",
  color: "#fff",
  fontSize: "16px",
  cursor: "pointer",
  transition: "all 0.4s ease 0.2s",
};

const signinText = {
  marginTop: "5px",
  fontSize: "14px",
  color: "#fff",
  textAlign: "center",
};

export default LoginScreen;
