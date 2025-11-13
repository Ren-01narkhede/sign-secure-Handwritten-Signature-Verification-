import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:9090/api/auth/register";

function RegistrationPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    department: "",
    year: "",
    password: "",
    category: "student",
  });
  //const [error, setError] = useState("");
  const[hover, setHover] =   useState(false);
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(API_URL, formData);
      alert(response.data);
      navigate("/login");
    } catch (error) {
      alert("Registration failed! Please try again.");
    }
  };

return (
  <>
   
    <nav style={navBar}>
      <h2 style={logo}>SignSecure</h2>
      <div style={navLinks}>
        <span style={link} onClick={() => navigate("/")}>Home</span>
        <span style={link} onClick={() => navigate("/login")}>Login</span>
        {/* <span style={link} onClick={() => navigate("/about")}>About</span> */}
      </div>
    </nav>

   
    <div style={outerContainer}>
      <div style={leftPanel}>
        <div style={overlay}></div>
      </div>

      <div style={rightPanel}>
        <form style={formContainer} onSubmit={handleRegister}>
          <h2 style={title}>Sign Up</h2>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            style={input}
          />
          <input
            type="email"
            name="email"
            placeholder="Email address"
            value={formData.email}
            onChange={handleChange}
            style={input}
          />
          <input
            type="tel"
            name="mobile"
            placeholder="Mobile Number"
            value={formData.mobile}
            onChange={handleChange}
            style={input}
          />
          <input
            type="text"
            name="department"
            placeholder="Department"
            value={formData.department}
            onChange={handleChange}
            style={input}
          />
          <input
            type="text"
            name="year"
            placeholder="Year"
            value={formData.year}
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
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            style={input}
          >
            <option value="who?">Who?</option>
            <option value="student">Student</option>
            <option value="warden">Warden</option>
            <option value="hod">HOD</option>
          </select>

          <button
            type="submit"
            style={{
              ...button,
              opacity: hover ? 0.9 : 1,
              transform: hover ? "translateY(-5px)" : "translateY(0)",
              boxShadow: hover
                ? "0 6px 12px #5C7C89"
                : "0 3px 6px #242424",
            }}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            Sign Up
          </button>

          <p style={signinText}>
            Already have an account?{" "}
            <span
              style={{ color: "#5C7C89", cursor: "pointer" }}
              onClick={() => navigate("/login")}
            >
              Sign In →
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
  backgroundSize: "cover",
  backgroundPosition: "center",
  // boxShadow:"0 4px 8px #242424, 0 8px 16px #242424, 0 16px 24px #242424",
  position: "relative",
  top: 0,
  bottom: 0,
  left: 0,
  right: "50%",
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
  // boxShadow: "0 8px 20px rgba(0, 0, 0, 0.1)",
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
  border: "none",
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

export default RegistrationPage;
