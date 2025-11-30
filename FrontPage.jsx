import React from "react";
import Login from "./Login";
import Register from "./Register";

const frontStyles = {
  page: {
    minHeight: "100vh",
    width: "100%",
    backgroundImage:
      "url('https://wallpapers.com/images/hd/professional-background-9clg4ra15cwxpfk5.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },

  cardWrapper: {
    background: "rgba(0,0,0,0.5)",
    backdropFilter: "blur(10px)",
    padding: "2.5rem",
    width: "440px",
    borderRadius: "25px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
    textAlign: "center",
    border: "1px solid rgba(255,255,255,0.2)",
  },

  headerRow: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "14px",
    marginBottom: "18px",
  },

  logo: {
    width: "70px",
    filter: "drop-shadow(0 0 6px white)",
  },

  title: {
    fontSize: "2.1rem",
    fontWeight: "900",
    color: "#ffffff",
    textShadow: "0px 2px 15px rgba(0,0,0,0.8)",
    margin: 0,
  },

  subtitle: {
    fontSize: "1.05rem",
    marginBottom: "20px",
    color: "#e6e6e6",
  },
};

const FrontPage = ({ isRegister, setIsRegister, setUser, setShowFront }) => {
  return (
    <div style={frontStyles.page}>
      <div style={frontStyles.cardWrapper}>

        
        <div style={frontStyles.headerRow}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/1048/1048949.png"
            alt="university-logo"
            style={frontStyles.logo}
          />
          <h1 style={frontStyles.title}>KL University</h1>
        </div>

        <p style={frontStyles.subtitle}>Student Activity Hub Portal</p>

       
        <div
          style={{
            marginBottom: "20px",
            display: "flex",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/3177/3177440.png"
            alt="admin-icon"
            style={{ width: "55px", cursor: "default", opacity: 0.8 }}
          />

          <img
            src="https://cdn-icons-png.flaticon.com/512/1946/1946429.png"
            alt="student-icon"
            style={{ width: "55px", cursor: "default", opacity: 0.8 }}
          />
        </div>

        
        {isRegister ? (
          <Register
            setUser={setUser}
            setIsRegister={setIsRegister}
            setShowFront={setShowFront}
          />
        ) : (
          <Login
            setUser={setUser}
            setIsRegister={setIsRegister}
            setShowFront={setShowFront}
          />
        )}
      </div>
    </div>
  );
};

export default FrontPage;