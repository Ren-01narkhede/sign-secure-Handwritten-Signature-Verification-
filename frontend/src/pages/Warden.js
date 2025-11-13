import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const API_URL = "http://127.0.0.1:5000/verify"; 
const BACKEND_API_URL = "http://localhost:9090/api/leave/decision"; 
function Warden() {
  const navigate = useNavigate();
  const [studentEmail, setStudentEmail] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileName, setFileName] = useState("No file chosen");
  const [verificationResult, setVerificationResult] = useState("");
  const [confidence, setConfidence] = useState(null);
  const [decision, setDecision] = useState(null);
  const[hover, setHover] = useState(false);

  
  const handleEmailChange = (e) => {
    setStudentEmail(e.target.value);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setFileName(file.name);
    }
  };

  
  const handleUploadAndVerify = async () => {
    if (!selectedFile || !studentEmail) {
      alert("Please enter Student Email and select a file!");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("email", studentEmail);

    try {
      const response = await axios.post(API_URL, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setVerificationResult(response.data.signature);
      setConfidence(response.data.confidence);
    } catch (error) {
      console.error("Verification failed:", error);
      alert("Error verifying signature. Please try again.");
    }
  };

 
  const handleDecision = async (status) => {
    setDecision(status);

    try {
      await axios.post(
        BACKEND_API_URL,
        { studentEmail, status: status.toUpperCase() }, 
        { headers: { "Content-Type": "application/json" } } 
      );

      alert(`Leave ${status.toUpperCase()}!`);
    } catch (error) {
      console.error("Error updating leave status:", error);
      alert("Failed to update leave decision.");
    }
  };

  return (
    <>
    <nav style={{
       width: "100%",
      backgroundColor: "#011425",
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
        marginTop:"20px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#5C7C89",
      }}
    >
      <div
        style={{
          backgroundColor: "#1F4959",
          // border:"2px solid #011425",
          padding: "30px",
          // borderRadius: "10px",
          boxShadow: " 0 8px 16px #011425, 0 4px 8px #011425, 0 2px 4px #011425",
          width: "400px",
          textAlign: "center",
        }}
      >
        <h1 style={{ marginBottom: "30px",color:"#fff" }}>Verify Leave Request</h1>

        
        <div style={{ textAlign: "left", marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "10px", color:"white"}}>
            Student Email:
          </label>
          <input
            type="email"
            value={studentEmail}
            onChange={handleEmailChange}
            placeholder="Enter student email"
            style={{
              background:"#95a7aeff",
              width: "100%",
              padding: "8px",
              // border: "2px solid #011425",
              borderRadius: "4px",
            }}
          />
        </div>

       
        <div style={{ textAlign: "left", marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "10px", color:"white"}}>
            Upload Signature Image:
          </label>
          <div style={{ display: "flex", alignItems: "center" }}>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              style={{ display: "none" }}
              id="fileInput"
            />
            <label
            htmlFor="fileInput"
            style={{
              padding: "10px 16px",
              border: "2px solid #5C7C89",
              borderRadius: "8px",
              marginRight: "10px",
              cursor: "pointer",
              backgroundColor: selectedFile ? "#011425" : "#e0e0e0",
              color: selectedFile ? "white" : "black",
              fontWeight: "bold",
              transition: "all 0.3s ease",
              boxShadow: selectedFile
                ? "0 0 10px #011425"
                : "0 4px 6px #011425",
              transform: selectedFile ? "scale(1.05)" : "scale(1)",
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = selectedFile ? "#5C7C89" : "#d6d6d6";
              e.target.style.transform = "scale(1.08)";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = selectedFile ? "#011425" : "#e0e0e0";
              e.target.style.transform = "scale(1)";
            }}
          >
            {selectedFile ? "File Selected" : "Choose File"}
          </label>

            <span style={{color:"white"}}>{fileName}</span>
          </div>
        </div>

        
        <button
          onClick={handleUploadAndVerify}
          style={{
            
            backgroundColor: "#011425",
            color: "white",
            padding: "12px 20px",
            border: "none",
            borderRadius: "10px",
            marginBottom: "20px",
            width: "100%",
            boxShadow:"0 2px #5C7C89",
            opacity:hover?0.9 :1,
            transform:hover?"translateY(-5px)":"translateY(0)",
            boxShadow: hover? "0 6px 12px #5C7C89":"0 3px 6px #242424",
            transition: "all 0.4s ease-in-out",
          }}
          onMouseEnter={() =>setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          Upload & Verify
        </button>

        
        {verificationResult && (
          <div
            style={{
              marginBottom: "20px",
              padding: "10px",
              borderRadius: "5px",
              backgroundColor:
                verificationResult === "REAL" ? "#d4edda" : "#f8d7da",
              color: verificationResult === "REAL" ? "#155724" : "#721c24",
            }}
          >
            <strong>Signature: {verificationResult}</strong>
            <p>Confidence: {(confidence * 100).toFixed(2)}%</p>
          </div>
        )}

       
        {verificationResult && (
          <>
            <h2 style={{ marginBottom: "20px", textAlign: "left", color:"#fff"}}>
              Make your decision
            </h2>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <button
                onClick={() => handleDecision("approved")}
                style={{
                  backgroundColor: "#4caf50",
                  color: "white",
                  padding: "12px 20px",
                  border: "none",
                  borderRadius: "5px",
                  width: "48%",
                }}
                disabled={verificationResult === "FAKE"}
              >
                Approve Leave
              </button>
              <button
                onClick={() => handleDecision("denied")}
                style={{
                  backgroundColor: "#f44336",
                  color: "white",
                  padding: "12px 20px",
                  border: "none",
                  borderRadius: "5px",
                  width: "48%",
                }}
              >
                Deny Leave
              </button>
            </div>
          </>
        )}
      </div>
    </div>
    </>
    
  );
}

export default Warden;
