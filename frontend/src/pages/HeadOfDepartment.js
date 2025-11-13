import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const API_URL = "http://localhost:9090/api/leave/all"; // Backend API to get leave requests

function HeadOfDepartment() {
  const navigate = useNavigate();
  const [leaveRequests, setLeaveRequests] = useState([]);

  useEffect(() => {
    fetchLeaveRequests();
  }, []);

  const fetchLeaveRequests = async () => {
    try {
      const response = await axios.get(API_URL);
      setLeaveRequests(response.data);
    } catch (error) {
      console.error("Error fetching leave requests:", error);
    }
  };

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
        flexDirection: "column",
        alignItems: "center",
        padding: "20px",
        backgroundColor: "#5C7C89",
        minHeight: "100vh",
        boxSizing: "border-box",
        marginTop:"30px",
      }}
    >
      <h1 style={{ marginBottom: "20px", marginTop:"20px", color:"#fff" }}>Leave Requests</h1>

      <div style={{ width: "80%", maxWidth: "800px", color:"#fff" }}>
        {leaveRequests.length === 0 ? (
          <p>No leave requests available.</p>
        ) : (
          leaveRequests.map((request, index) => (
            <div
              key={index}
              style={{
                backgroundColor:
                  request.status === "APPROVED" ? "#011425" : "#011425",
                padding: "20px",
                marginBottom: "20px",
                borderRadius: "8px",
                boxShadow:"0 4px #fff",
              }}
            >
              <h2
                style={{
                  marginBottom: "10px",
                  color: request.status === "APPROVED" ? "#0f9d58" : "#F68F84",
                }}
              >
                {request.status === "APPROVED"
                  ? "Leave Approved"
                  : "Fake Signature Detected"}
              </h2>

              {/* 🔹 Student Details */}
              <p>
                <strong>Student Name:</strong> {request.studentName}
              </p>
              <p>
                <strong>Email:</strong> {request.studentEmail}
              </p>
              <p>
                <strong>Department:</strong> {request.department}
              </p>
              <p>
                <strong>Year:</strong> {request.year}
              </p>

              <p style={{ marginTop: "10px" }}>
                {request.status === "APPROVED"
                  ? `Leave has been approved.`
                  : "Leave application has a suspected fake signature. Please verify and take action."}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
    </>
    
  );
}

export default HeadOfDepartment;
