import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate} from "react-router-dom";

const BACKEND_API_URL = "http://localhost:9090/api/leave/status";

function Student() {
  const navigate = useNavigate();
  const [studentEmail, setStudentEmail] = useState(
    localStorage.getItem("mail")
  ); // Ensure email is set before request
  const [leaveStatus, setLeaveStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!studentEmail) {
      setLeaveStatus("No email found. Please log in.");
      setLoading(false);
      return;
    }

    const fetchLeaveStatus = async () => {
      try {
        console.log("Fetching status for:", studentEmail);
        const response = await axios.get(`${BACKEND_API_URL}/${studentEmail}`);

        if (response.data && response.data.status) {
          setLeaveStatus(response.data.status.toUpperCase()); // Convert to uppercase for consistency
        } else {
          setLeaveStatus("No leave request found.");
        }
      } catch (error) {
        console.error("Error fetching leave status:", error);
        setLeaveStatus("Error fetching leave status.");
      } finally {
        setLoading(false);
      }
    };

    fetchLeaveStatus();
  }, [studentEmail]); // Runs only when `studentEmail` is set

  return (
    <>
    <nav style={{
       width: "100%",
      backgroundColor: "#1F4959",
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
        <span style={{
          color: "#00d4ff",
          textDecoration: "none",
          cursor: "pointer",
          transition: "color 0.3s",
        }} onClick={() => navigate("/")}>Home</span>
        <span style={{
          color: "#00d4ff",
          textDecoration: "none",
          cursor: "pointer",
          transition: "color 0.3s",
        }} onClick={() => navigate("/")}>Logout</span>
        {/* <span style={link} onClick={() => navigate("/about")}>About</span> */}
      </div>
    </nav>
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#5C7C89",
      }}
    >
      <div
        style={{
          backgroundColor: "#011425",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
          width: "400px",
          textAlign: "center",
        }}
      >
        <h2 style={{ marginBottom: "25px", fontSize: "28px", color:"#fff" }}>
          Notifications
        </h2>

        <div
          style={{
            backgroundColor: "#d8d2d2ff",
            padding: "20px",
            borderRadius: "8px",
            textAlign: "left",
          }}
        >
          {loading ? (
            <p>Loading...</p>
          ) : (
            <>
              <p style={{ marginBottom: "5px", fontWeight: "bold" }}>
                {leaveStatus === "APPROVED"
                  ? "✅ Your leave request has been approved."
                  : leaveStatus === "DENIED"
                  ? "❌ Your leave request has been denied."
                  : leaveStatus}
              </p>
              <p style={{ fontSize: "14px", color: "#666" }}>
                {new Date().toLocaleDateString()} {/* Show current date */}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
    </>
    
  );
}

export default Student;
