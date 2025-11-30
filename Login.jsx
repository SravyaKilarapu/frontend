import React, { useState } from "react";
import FadeIn from "./FadeIn";

const styles = {
  input: {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    borderRadius: "10px",
    border: "1px solid #ccc",
  },
  button: {
    background: "red",
    color: "white",
    padding: "10px 15px",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    marginTop: "10px",
    transition: "0.3s",
  },
  clickable: {
    color: "blue",
    cursor: "pointer",
  },
};

const Login = ({ setUser, setIsRegister, setShowFront }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("student");

  const handleLogin = async () => {
    if (!name || !email) {
      alert("⚠ Enter Username & Email");
      return;
    }

    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (!gmailRegex.test(email)) {
      alert("❌ Invalid Gmail address");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email: email.toLowerCase(),
          role,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        alert(`✅ Welcome, ${data.user.name}!`);
        setUser(data.user);
        setShowFront(false);
      } else {
        alert(data.message || "❌ Invalid credentials.");
      }
    } catch (err) {
      console.error(err);
      alert("❌ Error connecting to server");
    }
  };

  return (
    <FadeIn>
      <h2>🔑 Login</h2>
      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        style={styles.input}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="email"
        placeholder="Enter Email (e.g. yourname@gmail.com)"
        value={email}
        style={styles.input}
        onChange={(e) => setEmail(e.target.value)}
      />
      <select
        value={role}
        style={styles.input}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="student">Student</option>
        <option value="admin">Admin</option>
      </select>

      <button
        style={styles.button}
        onMouseOver={(e) => (e.target.style.background = "#e65c50")}
        onMouseOut={(e) => (e.target.style.background = "red")}
        onClick={handleLogin}
      >
        Login
      </button>

      <p>
        Don’t have an account?{" "}
        <span style={styles.clickable} onClick={() => setIsRegister(true)}>
          Register
        </span>
      </p>
    </FadeIn>
  );
};

export default Login;
