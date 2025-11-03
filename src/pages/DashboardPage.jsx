// Dylan Retana (ID: 467710)
// DashboardPage.jsx
// Student dashboard: shows profile info like assignment requires

import React from "react";

export default function DashboardPage({ student }) {
  if (!student) {
    return <div className="card">No student data.</div>;
  }

  return (
    <div className="card">
      <div className="card-title">Student Dashboard</div>
      <div className="card-sub">
        Welcome, {student.firstName}! ({student.isAdmin ? "Admin" : "Student"})
      </div>

      <p style={{ fontSize: "0.9rem", lineHeight: "1.4rem" }}>
        <b>Student ID:</b> {student.studentId}
        <br />
        <b>Name:</b> {student.firstName} {student.lastName}
        <br />
        <b>Department:</b> {student.department}
        <br />
        <b>Program:</b> {student.program}
        <br />
        <b>Email:</b> {student.email}
        <br />
        <b>Phone:</b> {student.phone}
        <br />
        <b>Birthday:</b> {student.birthday}
      </p>

      <div className="small-note">
        This dashboard is the view a logged-in student would see.
      </div>
    </div>
  );
}
