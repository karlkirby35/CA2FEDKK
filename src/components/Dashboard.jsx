import React, { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import Login from "./Login";
import Register from "./Register";

export default function Dashboard() {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Side Navigation */}
      <nav className="w-64 bg-white shadow-md p-6 flex flex-col">
        <h2 className="text-xl font-bold mb-6">Dashboard</h2>
        <Link to="/appointments" className="mb-3 text-blue-600 hover:underline">
          Appointments
        </Link>
        <Link to="/patients" className="mb-3 text-blue-600 hover:underline">
          Patients
        </Link>
        <Link to="/doctors" className="mb-3 text-blue-600 hover:underline">
          Doctors
        </Link>
      </nav>

      {/* Main content */}
      <div className="flex-1 p-6">
        {/* Login/Register toggle */}
        <div className="mb-6 flex gap-2">
          <button
            onClick={() => setShowLogin(true)}
            className={`p-2 rounded ${showLogin ? "bg-blue-500 text-white" : "bg-gray-300"}`}
          >
            Login
          </button>
          <button
            onClick={() => setShowLogin(false)}
            className={`p-2 rounded ${!showLogin ? "bg-blue-500 text-white" : "bg-gray-300"}`}
          >
            Register
          </button>
        </div>

        {/* Show Login/Register Form */}
        <div className="w-96">{showLogin ? <Login /> : <Register />}</div>

        {/* Render current page from side nav */}
        <Outlet />
      </div>
    </div>
  );
}
