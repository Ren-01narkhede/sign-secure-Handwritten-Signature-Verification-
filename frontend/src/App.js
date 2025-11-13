import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userCategory, setUserCategory] = useState("");
  const [loginActive, setHoverLogin] = useState(false);
  const [hoverRegister, setHoverRegister] = useState(false);
  const [hoverLogOut, setlogHover] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const category = localStorage.getItem("category");
    if (token) {
      setIsLoggedIn(true);
      setUserCategory(category);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("mail");
    localStorage.removeItem("category");
    setIsLoggedIn(false);
    setUserCategory("");
    navigate("/login");
  };
 

  return (
    <>
    <nav style={{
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
    }}>
      <h2 style={{
        background: "linear-gradient(90deg, #00d4ff, #5C7C89)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",

        fontSize: "25px",
        fontWeight: "600",
        letterSpacing: "1px",
      }}>SignSecure</h2>
      <div style={{
        display: "flex",
        gap: "25px",
      }}>
      </div>
    </nav>
    <div style={outerContainer}>
      
      <div style={leftPanel}>
        <div style={overlay}></div>
      </div>

      
      <div style={rightPanel}>
        {!isLoggedIn ? (
          <div style={welcomeContainer}>
            <h1 style={welcomeTitle}>Welcome to <span style ={subTitle}>SignSecure</span>
            </h1>
            <p style={welcomeText}>
              Verify signatures securely and efficiently.
            </p>

            <div style={buttonGroup}>
              
              <button
                style={{
                  ...button,
                  opacity: loginActive ? 0.9 : 1,
                  transform: loginActive ? "translateY(-5px)" : "translateY(0)",
                  boxShadow: loginActive
                    ? "0 6px 12px #5C7C89"
                    : "0 3px 6px #242424",
                    transition:"all 0.4s ease-in-out 0.2s",
                }}
                onMouseEnter={() => setHoverLogin(true)}
                onMouseLeave={() => setHoverLogin(false)}

                onClick={() => navigate("/login")}
              >
                Login
              </button>

              
              <button
                style={{
                  ...button,
                  marginLeft: "15px",
                  opacity: hoverRegister ? 0.9 : 1,
                  transform: hoverRegister ? "translateY(-5px)" : "translateY(0)",
                  boxShadow: hoverRegister
                    ? "0 6px 12px #5C7C89"
                    : "0 3px 6px #242424",
                    transition:"all 0.4s ease-in-out 0.2s",
                }}
                 onMouseEnter={() => setHoverRegister(true)}
                onMouseLeave={() => setHoverRegister(false)}
                onClick={() => navigate("/registration")}
              >
                Register
              </button>
            </div>
          </div>
        ) : (
          <div>
            <h2 style={{ marginBottom: "20px",
              color:"white",
             }}>Welcome Back!</h2>
            <p style={{color:"white"}}>User Category: {userCategory}</p>
            <button style={{...button,
               ...button,
                  opacity: hoverLogOut ? 0.9 : 1,
                  transform: hoverLogOut ? "translateY(-5px)" : "translateY(0)",
                  boxShadow: hoverLogOut
                    ? "0 6px 12px #5C7C89"
                    : "0 3px 6px #242424",
                    transition:"all 0.4s ease-in-out 0.2s",
            }}
                onMouseEnter={() => setlogHover(true)}
                onMouseLeave={() => setlogHover(false)}
             onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
    </>
    
  );
}


const outerContainer = {
  display: "flex",
  height: "100vh",
  width: "100%",
  overflow: "hidden",
  fontFamily: "Poppins, sans-serif",
};

const leftPanel = {
  flex: 1,
  backgroundImage: "url('/reg.jpg')",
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
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "40px",
  position: "relative",
  zIndex: 3,
  marginLeft: "auto",
  maxWidth: "450px",
  boxShadow:"0 4px 8px #242424, 0 8px 16px #242424, 0 16px 24px #242424",
  // boxShadow: "0 8px 20px rgba(0, 0, 0, 0.1)",
  flexDirection: "column",
  textAlign: "center",
};

const welcomeContainer = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
};

const welcomeTitle = {
  fontSize: "50px",
  fontWeight: "600",
  marginBottom: "20px",
  color: "#fff",
};

const subTitle= {
  background: "linear-gradient(90deg, #00d4ff, #5C7C89)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: "400",
  letterSpacing: "1px",
};


const welcomeText = {
  fontSize: "16px",
  marginBottom: "30px",
  color: "#fff",
};

const buttonGroup = {
  display: "flex",
  justifyContent: "center",
};

const button = {
  padding: "12px 25px",
  borderRadius: "8px",
  border: "1px solid #5C7C89",
  background: "linear-gradient(135deg, #011425, #1F4959)",
  color: "#fff",
  fontSize: "16px",
  cursor: "pointer",
  transition: "opacity 0.3s ease",
};

export default App;
