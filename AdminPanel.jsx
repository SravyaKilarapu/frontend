import React, { useState, useEffect } from "react";

const styles = {
  panel: (show) => ({
    margin: "2rem auto",
    width: "60%",
    background: "white",
    padding: "2rem",
    borderRadius: "20px",
    boxShadow: "0px 6px 15px rgba(0,0,0,0.15)",
    opacity: show ? 1 : 0,
    transform: show ? "translateY(0)" : "translateY(40px)",
    transition: "all 0.7s ease-in-out",
  }),
  input: {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    borderRadius: "10px",
    border: "1px solid grey",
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
};

const AdminPanel = () => {
  const [events, setEvents] = useState([]);
  const [newEvent, setNewEvent] = useState("");

  const addEvent = () => {
    if (newEvent) {
      setEvents([...events, { name: newEvent, participants: [] }]);
      setNewEvent("");
    }
  };

  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={styles.panel(show)}>
      <h3>📌 Admin Panel</h3>
      <input
        type="text"
        placeholder="Add Event"
        value={newEvent}
        style={styles.input}
        onChange={(e) => setNewEvent(e.target.value)}
      />
      <button style={styles.button} onClick={addEvent}>
        Add Event
      </button>
      <ul>
        {events.map((event, i) => (
          <li key={i}>
            {event.name} – {event.participants.length} Participants
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminPanel;