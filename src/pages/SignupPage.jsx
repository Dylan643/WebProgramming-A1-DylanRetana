// Dylan Retana (ID: 467710)
// SignupPage.jsx
// Collects new student info and generates a Student ID
// After signup, redirects to dashboard
// Reference: React useState https://react.dev/reference/react/useState
// Reference: useNavigate https://reactrouter.com/en/main/hooks/use-navigate

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SignupPage({ onSignup }) {
  const nav = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    birthday: "",
    department: "SD",
    program: "Software Development - Diploma (2 years)",
    username: "",
    password: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // generate fake student id
    const newId = "S" + Date.now().toString().slice(-6);

    const newStudent = {
      studentId: newId,
      ...formData,
      isAdmin: false
    };

    // push up to App state
    onSignup(newStudent);

    // after signup, go to dashboard
    nav("/dashboard");
  };

  return (
    <div className="form-box">
      <h2>Student Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label>First Name</label>
          <input
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label>Last Name</label>
          <input
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label>Email</label>
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label>Phone</label>
          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        <div className="form-field">
          <label>Birthday</label>
          <input
            name="birthday"
            type="date"
            value={formData.birthday}
            onChange={handleChange}
          />
        </div>

        <div className="form-field">
          <label>Department</label>
          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
          >
            <option value="SD">SD</option>
          </select>
        </div>

        <div className="form-field">
          <label>Program</label>
          <select
            name="program"
            value={formData.program}
            onChange={handleChange}
          >
            <option>Software Development - Diploma (2 years)</option>
            <option>Software Development - Post-Diploma (1 year)</option>
            <option>Software Development - Certificate (6 months)</option>
          </select>
        </div>

        <div className="form-field">
          <label>Username</label>
          <input
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label>Password</label>
          <input
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <button className="btn-primary" type="submit">
          Sign Up
        </button>

        <div className="small-note">
          After signup the system creates a Student ID and sends you to
          Dashboard.
        </div>
      </form>
    </div>
  );
}
