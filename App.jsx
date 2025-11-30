import React, { useState } from "react";
import Navbar from "./components/Navbar";
import FrontPage from "./components/FrontPage";  
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";

export default function App() {
  const [user, setUser] = useState(null);
  const [isRegister, setIsRegister] = useState(false);
  const [showFront, setShowFront] = useState(true);  

  return (
    <div>
      <Navbar />

      {showFront ? (
        <FrontPage 
    setShowFront={setShowFront}
    isRegister={isRegister}
    setIsRegister={setIsRegister}
    setUser={setUser}
/>

      ) : !user ? (
        isRegister ? (
          <Register setUser={setUser} setIsRegister={setIsRegister} />
        ) : (
          <Login setUser={setUser} setIsRegister={setIsRegister} />
        )
      ) : (
        <Dashboard user={user} setUser={setUser} />
      )}
    </div>
  );
}