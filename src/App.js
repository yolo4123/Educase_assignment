import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Welcome from "./Welcome";
import CreateAccount from "./CreateAccount";
import Login from "./Login";
import Account from "./Account";

function getRandomAvatar() {
  const seed = Math.floor(Math.random() * 100000);
  return `https://api.dicebear.com/7.x/thumbs/svg?seed=${seed}`;
}

export default function App() {
  const [profile, setProfile] = useState({});
  const [avatar, setAvatar] = useState(getRandomAvatar());

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/create" element={<CreateAccount setProfile={setProfile} setAvatar={setAvatar} />} />
        <Route path="/login" element={<Login setProfile={setProfile} setAvatar={setAvatar} />} />
        <Route path="/account" element={<Account profile={profile} avatar={avatar} />} />
      </Routes>
    </Router>
  );
}
