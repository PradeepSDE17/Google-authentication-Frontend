// src/App.js
import React from "react";
import { auth, provider, signInWithPopup } from "./firebase"; // ✅ Correct import

function App() {
  const handleGoogleSignUp = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const token = await user.getIdToken();

      const response = await fetch("http://127.0.0.1:8000/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });

      if (response.ok) {
        console.log("✅ Sign-up verified by backend");
        window.location.href = "/blank";
      } else {
        const err = await response.json();
        alert("⚠️ Backend verification failed: " + err.detail);
      }
    } catch (error) {
      console.error("❌ Google Sign-up error:", error);
      alert("Sign-up failed!");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Firebase Google Sign-Up</h1>
      <button onClick={handleGoogleSignUp}>Sign Up with Google</button>
    </div>
  );
}

export default App;
