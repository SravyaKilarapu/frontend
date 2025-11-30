import React, { useState, useEffect } from "react";

const styles = {
  panel: (show) => ({
    margin: "2rem auto",
    width: "80%",
    background: "white",
    padding: "2rem",
    borderRadius: "20px",
    boxShadow: "0px 6px 15px rgba(0,0,0,0.15)",
    opacity: show ? 1 : 0,
    transform: show ? "translateY(0)" : "translateY(40px)",
    transition: "all 0.7s ease-in-out",
  }),
  activityGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "20px",
    marginTop: "1rem",
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "1rem",
    background: "#fafafa",
    boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
    textAlign: "center",
  },
  button: {
    background: "#ff6f61",
    color: "white",
    padding: "6px 12px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    marginTop: "8px",
    transition: "0.3s",
  },
  details: {
    marginTop: "10px",
    fontSize: "0.9rem",
    color: "#444",
    textAlign: "left",
    background: "#fff",
    padding: "8px",
    borderRadius: "8px",
    boxShadow: "inset 0 1px 4px rgba(0,0,0,0.1)",
  },
};

const StudentPanel = () => {
  const [activities] = useState([
    "Sports Day",
    "Music Club",
    "Hackathon",
    "Dance",
    "Arts Club",
    "College Radio",
    "Film Club",
    "Photography",
    "Drama/Theatre",
    "Coding Challenge",
  ]);

  const activityDetails = {
    "Sports Day": { date: "2025-10-01", time: "10:00 AM", registered: 0 },
    "Music Club": { date: "2025-10-02", time: "3:00 PM", registered: 0 },
    Hackathon: { date: "2025-10-05", time: "9:00 AM", registered: 0 },
    Dance: { date: "2025-10-07", time: "5:00 PM", registered: 0 },
    "Arts Club": { date: "2025-10-09", time: "2:00 PM", registered: 0 },
    "College Radio": { date: "2025-10-10", time: "4:00 PM", registered: 0 },
    "Film Club": { date: "2025-10-12", time: "6:30 PM", registered: 0 },
    Photography: { date: "2025-10-13", time: "11:00 AM", registered: 0 },
    "Drama/Theatre": { date: "2025-10-15", time: "7:00 PM", registered: 0 },
    "Coding Challenge": { date: "2025-10-18", time: "8:00 AM", registered: 0 },
  };

  const activityIcons = {
    "Sports Day": "🏃‍♂",
    "Music Club": "🎵",
    Hackathon: "💻",
    Dance: "💃",
    "Arts Club": "🎨",
    "College Radio": "📻",
    "Film Club": "🎬",
    Photography: "📸",
    "Drama/Theatre": "🎭",
    "Coding Challenge": "🤖",
  };

  const [joined, setJoined] = useState([]);
  const [registeredData, setRegisteredData] = useState(activityDetails);

  const joinActivity = (activity) => {
    if (!joined.includes(activity)) {
      setJoined([...joined, activity]);

      setRegisteredData((prev) => ({
        ...prev,
        [activity]: {
          ...prev[activity],
          registered: prev[activity].registered + 1,
        },
      }));

      alert(`You joined ${activity}`);
    }
  };

  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      
      <style>
        {`
        @keyframes shimmer {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        `}
      </style>

      <div
        style={{
          minHeight: "100vh",
          width: "100%",
          background: "linear-gradient(135deg, #1E3C72, #2A5298)",
          backgroundSize: "400% 400%",
          animation: "shimmer 8s ease infinite",
          padding: "2rem",
        }}
      >
        <div style={styles.panel(show)}>
          <h3>🎓 Student Panel</h3>
          <h4>Available Activities:</h4>

          <div style={styles.activityGrid}>
            {activities.sort().map((activity, i) => (
              <div key={i} style={styles.card}>
                <h4>
                  {activityIcons[activity]} {activity}
                </h4>
                <button style={styles.button} onClick={() => joinActivity(activity)}>
                  Join
                </button>

                {joined.includes(activity) && (
                  <div style={styles.details}>
                    <p>📅 Date: {registeredData[activity].date}</p>
                    <p>⏰ Time: {registeredData[activity].time}</p>
                    <p>👥 Registered: {registeredData[activity].registered}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <h4 style={{ marginTop: "2rem" }}>✅ My Participation:</h4>
          <ul>
            {joined.map((activity, i) => (
              <li key={i}>
                {activityIcons[activity]} {activity}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default StudentPanel;