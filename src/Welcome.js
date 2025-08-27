// Welcome.js

import React from "react";
import { useNavigate } from "react-router-dom";

const pageContainer = {
  minHeight: "100vh",
  background: "#f7f8fa",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  position: "relative"
};

const bottomBox = {
  width: "100%",
  maxWidth: 350,
  position: "fixed",
  left: "50%",
  bottom: 0,
  transform: "translateX(-50%)",
  background: "#f4f2f2",
  padding: "3.5rem 2rem 3.5rem 2rem",
  borderRadius: "16px 16px 0 0",
  boxShadow: "0 -4px 24px rgba(0,0,0,0.07)",
  textAlign: "center"
};

const titleStyle = {
  fontWeight: 700,
  fontSize: "1.25rem",
  marginBottom: 10,
  color: "#222"
};

const descStyle = {
  fontSize: "1rem",
  color: "#555",
  marginBottom: 22,
  lineHeight: 1.4
};

const buttonStyle = {
  width: "100%",
  padding: "14px 0",
  borderRadius: 8,
  border: "none",
  fontWeight: 700,
  fontSize: "1rem",
  marginBottom: 14,
  cursor: "pointer",
  transition: "background 0.3s"
};

const createAccountBtn = {
  ...buttonStyle,
  background: "#8e65ff",
  color: "#fff"
};

const loginBtn = {
  ...buttonStyle,
  background: "#ede7fe",
  color: "#6707ff"
};

export default function Welcome() {
  const navigate = useNavigate();
  return (
    <div style={pageContainer}>
      <div style={bottomBox}>
        <h2 style={titleStyle}>Welcome to PopX</h2>
        <p style={descStyle}>
          Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit.
        </p>
        <button style={createAccountBtn} onClick={() => navigate("/create")}>
          Create Account
        </button>
        <button style={loginBtn} onClick={() => navigate("/login")}>
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}
