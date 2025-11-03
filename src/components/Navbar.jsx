// Dylan Retana (ID: 467710)
// Navbar with links to app pages
// Reference: react-router-dom <Link> https://reactrouter.com/en/main/components/link

import React from "react";
import { Link } from "react-router-dom";

function Navbar({ isLoggedIn, isAdmin, onLogout }) {
  return (
    <header className="navbar">
      <div className="nav-left">
        <Link className="nav-link" to="/programs">
          Programs
        </Link>
        <Link className="nav-link" to="/courses">
          Courses
        </Link>
        
        {isLoggedIn && !isAdmin && (
          <>
            <Link className="nav-link" to="/register">
              Register
            </Link>
            <Link className="nav-link" to="/contact">
              Contact Admin
            </Link>
          </>
        )}

        {isAdmin && (
          <>
            <Link className="nav-link" to="/admin/courses">
              Manage Courses
            </Link>
            <Link className="nav-link" to="/admin/students">
              View Students
            </Link>
            <Link className="nav-link" to="/admin/messages">
              Messages
            </Link>
          </>
        )}

        {isLoggedIn && (
          <Link className="nav-link" to="/dashboard">
            Dashboard
          </Link>
        )}
      </div>

      <div className="nav-right">
        {!isLoggedIn && (
          <>
            <Link className="nav-link" to="/signup">
              Sign Up
            </Link>
            <Link className="nav-link" to="/login">
              Log In
            </Link>
          </>
        )}

        {isLoggedIn && (
          <>
            <button className="logout-btn" onClick={onLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </header>
  );
}

export default Navbar;
