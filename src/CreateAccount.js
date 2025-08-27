import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  container, box, title, labelStyle, inputStyle, inputErrorStyle, errorStyle,
  primaryBtn, radioContainer, radioLabel
} from "./styles";

export default function CreateAccount({ setProfile, setAvatar }) {
  const [form, setForm] = useState({
    name: "", phone: "", email: "", password: "", company: "", agency: "yes"
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = (f) => {
    const e = {};
    if (!f.name.trim()) e.name = "Full name is required";
    if (!f.phone.trim()) e.phone = "Phone is required";
    else if (!/^\d{10,}$/.test(f.phone)) e.phone = "Phone must be at least 10 digits and digits only";
    if (!f.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Enter a valid email";
    if (!f.password.trim()) e.password = "Password is required";
    else if (f.password.length < 6) e.password = "Password minimum 6 characters";
    if (!f.company.trim()) e.company = "Company is required";
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const foundErrors = validate(form);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length) return;
    setProfile(form);
    setAvatar(`https://api.dicebear.com/7.x/thumbs/svg?seed=${Math.floor(Math.random() * 100000)}`);
    localStorage.setItem("popx_user", JSON.stringify(form));
    navigate("/account");
  };

  return (
    <div style={container}>
      <form style={box} onSubmit={handleSubmit} noValidate autoComplete="off">
        <h2 style={title}>Create your PopX account</h2>
        {["name", "phone", "email", "password", "company"].map((key, i) => (
          <div key={key} style={{ marginBottom: 18 }}>
            <label style={labelStyle}>
              {["Full Name", "Phone number", "Email address", "Password", "Company name"][i]}*
            </label>
            <input
              name={key}
              type={key==="password"?"password":key==="phone"?"tel":"text"}
              style={{ ...inputStyle, ...(errors[key] ? inputErrorStyle : {}) }}
              value={form[key]}
              onChange={handleChange}
              required
              placeholder={["Full Name", "Phone number", "Email address", "Password", "Company name"][i]}
            />
            {errors[key] && <span style={errorStyle}>{errors[key]}</span>}
          </div>
        ))}
        <div style={{ marginBottom: 21 }}>
          <label style={labelStyle}>Are you an Agency?*</label>
          <div style={radioContainer}>
            <label style={radioLabel}>
              <input type="radio" name="agency" value="yes" checked={form.agency==="yes"} onChange={handleChange}/> Yes
            </label>
            <label style={radioLabel}>
              <input type="radio" name="agency" value="no" checked={form.agency==="no"} onChange={handleChange}/> No
            </label>
          </div>
        </div>
        <button style={primaryBtn} type="submit">Create Account</button>
      </form>
    </div>
  );
}
