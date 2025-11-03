// Dylan Retana (ID: 467710)
// AdminStudentsPage.jsx
// Admin can view all registered students and their details

import React, { useState } from "react";

export default function AdminStudentsPage({ students }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterProgram, setFilterProgram] = useState("All");

  // Get only students (not admins)
  const actualStudents = students.filter(s => !s.isAdmin);

  // Get unique programs
  const programs = ["All", ...new Set(actualStudents.map(s => s.program))];

  // Filter students
  const filteredStudents = actualStudents.filter((student) => {
    const matchesSearch =
      student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesProgram =
      filterProgram === "All" || student.program === filterProgram;

    return matchesSearch && matchesProgram;
  });

  return (
    <div>
      <h2>Admin - Registered Students</h2>
      <p className="small-note">
        View all students registered in the system.
      </p>

      {/* Search and Filter */}
      <div style={{ display: "flex", gap: "15px", marginBottom: "20px", flexWrap: "wrap" }}>
        <div className="form-field" style={{ flex: "1 1 300px" }}>
          <label>Search Students</label>
          <input
            type="text"
            placeholder="Search by name, ID, or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="form-field" style={{ flex: "0 1 250px" }}>
          <label>Filter by Program</label>
          <select
            value={filterProgram}
            onChange={(e) => setFilterProgram(e.target.value)}
          >
            {programs.map((prog) => (
              <option key={prog} value={prog}>
                {prog}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Students List */}
      <div className="card">
        <div className="card-title">
          Registered Students ({filteredStudents.length})
        </div>

        {filteredStudents.length === 0 && (
          <div className="small-note">No students found.</div>
        )}

        {filteredStudents.map((student) => (
          <div
            key={student.studentId}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "5px",
              backgroundColor: "#f9f9f9"
            }}
          >
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <div>
                <strong>Name:</strong> {student.firstName} {student.lastName}
              </div>
              <div>
                <strong>Student ID:</strong> {student.studentId}
              </div>
              <div>
                <strong>Email:</strong> {student.email}
              </div>
              <div>
                <strong>Phone:</strong> {student.phone}
              </div>
              <div>
                <strong>Birthday:</strong> {student.birthday}
              </div>
              <div>
                <strong>Department:</strong> {student.department}
              </div>
              <div style={{ gridColumn: "1 / -1" }}>
                <strong>Program:</strong> {student.program}
              </div>
              <div style={{ gridColumn: "1 / -1", fontSize: "0.85em", color: "#666" }}>
                <strong>Username:</strong> {student.username}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      <div style={{ marginTop: "20px", display: "flex", gap: "15px", flexWrap: "wrap" }}>
        {programs.filter(p => p !== "All").map((prog) => {
          const count = actualStudents.filter(s => s.program === prog).length;
          return (
            <div key={prog} className="card" style={{ flex: "1 1 200px", padding: "10px" }}>
              <div style={{ fontSize: "0.85em", color: "#666" }}>
                {prog}
              </div>
              <div style={{ fontSize: "1.5em", fontWeight: "bold" }}>
                {count}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
