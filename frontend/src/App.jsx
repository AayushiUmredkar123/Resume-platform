import React, { useEffect, useState } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user") || "null"));

  useEffect(() => {
    localStorage.setItem("token", token || "");
    localStorage.setItem("user", JSON.stringify(user || null));
  }, [token, user]);

  return (
    <div className="min-h-screen">
      {token ? (
        <Dashboard token={token} setToken={setToken} user={user} setUser={setUser} />
      ) : (
        <Login setToken={setToken} setUser={setUser} />
      )}
    </div>
  );
}
