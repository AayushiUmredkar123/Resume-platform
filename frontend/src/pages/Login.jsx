import React, { useState } from "react";
import { post } from "../api";

export default function Login({ setToken, setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const path = isSignup ? "/auth/signup" : "/auth/login";
      const body = isSignup ? { email, password, name } : { email, password };
      const resp = await post(path, body);
      if (resp.access_token) {
        setToken(resp.access_token);
        setUser(resp.user);
      } else {
        alert(resp.detail || "Error");
      }
    } catch (err) {
      alert("Network error");
    }
  }

  return (
    <div className="max-w-md mx-auto p-8 mt-20 bg-white rounded-xl shadow-lg">
      <h1 className="text-2xl font-bold mb-4 text-center">Resume Platform</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        {isSignup && (
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="w-full p-2 border rounded"
          />
        )}
        <input
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full p-2 border rounded"
          type="email"
        />
        <input
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full p-2 border rounded"
          type="password"
        />
        <div className="flex items-center justify-between">
          <button className="px-4 py-2 bg-blue-600 text-white rounded">
            {isSignup ? "Signup" : "Login"}
          </button>
          <button
            type="button"
            onClick={() => setIsSignup(!isSignup)}
            className="text-sm text-gray-600"
          >
            {isSignup ? "Have an account? Login" : "Create account"}
          </button>
        </div>
        <div className="text-sm text-gray-500">
          Demo: hire-me@anshumat.org / HireMe@2025!
        </div>
      </form>
    </div>
  );
}
