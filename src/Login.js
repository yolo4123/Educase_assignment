import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { container, box, title, desc, labelStyle, inputStyle, inputErrorStyle, errorStyle, greyBtn } from "./styles";

export default function Login({ setProfile, setAvatar }) {
  const [login, setLogin] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const validate = ({ email, password }) => {
    const e = {};
    if (!email.trim()) e.email = "Email required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter valid email";
    if (!password.trim()) e.password = "Password required";
    return e;
  };

  const handleChange = (e) => {
    setLogin({ ...login, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
    setErrorMsg("");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const foundErrors = validate(login);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length) return;

    const stored = localStorage.getItem("popx_user");
    if (stored) {
      const details = JSON.parse(stored);
      if (details.email === login.email && details.password === login.password) {
        setProfile(details);
        setAvatar(`https://api.dicebear.com/7.x/thumbs/svg?seed=${Math.floor(Math.random() * 100000)}`);
        navigate("/account");
      } else {
        setErrorMsg("Invalid email or password.");
      }
    } else {
      setErrorMsg("No registered user found.");
    }
  };

  return (
    <div style={container}>
      <form style={box} onSubmit={handleLogin} noValidate autoComplete="off">
        <h2 style={title}>Signin to your PopX account</h2>
        <p style={desc}>Lorem ipsum dolor sit amet,<br/>consectetur adipiscing elit.</p>
        <div style={{ marginBottom: 17 }}>
          <label style={labelStyle}>Email Address</label>
          <input
            type="email"
            name="email"
            required
            placeholder="Enter email address"
            value={login.email}
            onChange={handleChange}
            style={{ ...inputStyle, ...(errors.email ? inputErrorStyle : {}) }}
            autoComplete="email"
          />
          {errors.email && <span style={errorStyle}>{errors.email}</span>}
        </div>
        <div style={{ marginBottom: 23 }}>
          <label style={labelStyle}>Password</label>
          <input
            type="password"
            name="password"
            required
            placeholder="Enter password"
            value={login.password}
            onChange={handleChange}
            style={{ ...inputStyle, ...(errors.password ? inputErrorStyle : {}) }}
            autoComplete="current-password"
          />
          {errors.password && <span style={errorStyle}>{errors.password}</span>}
        </div>
        {errorMsg && (
          <div style={{ color: "#d60202", marginBottom: 12, fontSize: 14 }}>
            {errorMsg}
          </div>
        )}
        <button style={greyBtn} type="submit">Login</button>
      </form>
    </div>
  );
}
