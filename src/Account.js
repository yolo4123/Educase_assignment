// Account.js

import React from "react";
import { container, accountBox, avatarStyle } from "./styles";

export default function Account({ profile, avatar }) {
  return (
    <div style={container}>
      <div style={{ width: "100%", maxWidth: 400, margin: "0 auto" }}>
        <h2 style={{
          textAlign: "center",
          fontSize: "1.25rem",
          fontWeight: 600,
          marginBottom: "1rem",
          letterSpacing: ".02em",
          color: "#222"
        }}>
          Account Settings
        </h2>
        <div style={accountBox}>
          <div style={{ display: "flex", alignItems: "center", marginBottom: 14 }}>
            <img src={avatar} alt="Profile" style={avatarStyle} />
            <div style={{ marginLeft: 12 }}>
              <strong style={{ fontSize: 18 }}>{profile.name || ""}</strong>
              <div style={{ fontSize: 15, color: "#333" }}>{profile.email || ""}</div>
            </div>
          </div>
          <div style={{ marginTop: 10, color: "#3e3e3e", fontSize: 16, lineHeight: 1.5 }}>
            {profile.phone && <div><b>Phone Number:</b> {profile.phone}</div>}
            {profile.company && <div><b>Company Name:</b> {profile.company}</div>}
            {profile.agency && (
              <div><b>Agency:</b> {profile.agency[0].toUpperCase() + profile.agency.slice(1)}</div>
            )}
          </div>
          <hr style={{ margin: "20px 0", borderTop: "1px dotted #dadada" }} />
        </div>
      </div>
    </div>
  );
}
