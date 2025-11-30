import React, { useState, useEffect } from "react";

const styles = {
  authBox: (show) => ({
    width: "350px",
    margin: "3rem auto",
    padding: "2rem",
    background: "white",
    borderRadius: "15px",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
    textAlign: "center",
    opacity: show ? 1 : 0,
    transform: show ? "translateY(0px)" : "translateY(40px)",
    transition: "all 0.6s ease-in-out",
  }),
};

const FadeIn = ({ children }) => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 50);
    return () => clearTimeout(timer);
  }, []);
  return <div style={styles.authBox(show)}>{children}</div>;
};

export default FadeIn;