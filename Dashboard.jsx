import React from "react";
import AdminPanel from "./AdminPanel";
import StudentPanel from "./StudentPanel";

const styles = {
  logoutBtn: {
    background: "#333",
    color: "white",
    padding: "8px 12px",
    borderRadius: "10px",
    margin: "10px",
    cursor: "pointer",
    border: "none",
    transition: "0.3s",
  },
};

const Dashboard = ({ user, setUser }) => {
  return (
    <div style={{ textAlign: "center", margin: "2rem" }}>
      <h2>Hi, {user.name} 👋</h2>
      <button
        style={styles.logoutBtn}
        onMouseOver={(e) => (e.target.style.background = "#555")}
        onMouseOut={(e) => (e.target.style.background = "#333")}
        onClick={() => setUser(null)}
      >
        Logout
      </button>
      {user.role === "admin" ? <AdminPanel /> : <StudentPanel />}
    </div>
  );
};

export default Dashboard;