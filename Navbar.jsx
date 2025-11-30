import React from "react";

const styles = {
  navbar: {
    background: "linear-gradient(90deg, #0a2a43, #114b78, #1870a0)", 
    padding: "1rem 2rem",
    color: "white",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.3)",
    position: "relative",
    overflow: "hidden",
  },

  topRow: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    fontSize: "1.8rem",
    fontWeight: "bold",
    textShadow: "0 2px 6px rgba(0,0,0,0.3)",
  },

  logo: {
    width: "55px",
    height: "55px",
    borderRadius: "50%",
    boxShadow: "0 0 12px rgba(255,255,255,0.4)",
    border: "2px solid rgba(255,255,255,0.5)",
  },

  subText: {
    marginTop: "4px",
    fontSize: "0.95rem",
    opacity: "0.9",
    letterSpacing: "0.5px",
  },

  floatingMessageContainer: {
    marginTop: "10px",
    width: "100%",
    height: "30px",
    overflow: "hidden",
  },

  floatingMessage: {
    display: "inline-block",
    whiteSpace: "nowrap",
    color: "#002244",
    background: "#87cefa",
    padding: "6px 16px",
    borderRadius: "12px",
    fontWeight: "bold",
    boxShadow: "0px 2px 6px rgba(0,0,0,0.25)",
    animation: "moveRight 8s linear infinite",
  },
};

const Navbar = () => {
  return (
    <div style={styles.navbar}>
      
    
      <div style={styles.topRow}>
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135692.png"
          alt="Logo"
          style={styles.logo}
        />
        <span>STUDENT ACTIVITY HUB</span>
      </div>

     
      <div style={styles.subText}>
        Explore • Participate • Grow | University Activity & Event Management Panel
      </div>

      
      <div style={styles.floatingMessageContainer}>
        <div style={styles.floatingMessage}>
          📢 Upcoming Events: Hackathon • Cultural Fest • Sports Selections • Workshops!
        </div>
      </div>

      
      <style>{`
        @keyframes moveRight {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default Navbar;