// Dylan Retana (ID: 467710)
// ContactPage.jsx
// Students can send a message to admin

import React, { useState } from "react";

export default function ContactPage({ student, onSubmit }) {
  const [subject, setSubject] = useState("");
  const [msg, setMsg] = useState("");
  const [status, setStatus] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    
    // Create message object
    const message = {
      studentId: student.studentId,
      studentName: `${student.firstName} ${student.lastName}`,
      subject: subject,
      message: msg,
      timestamp: new Date().toLocaleString()
    };
    
    // Pass to parent component
    if (onSubmit) {
      onSubmit(message);
    }
    
    // In Assignment 2 this would POST to backend for admins to read.
    setStatus("Message sent to admin (mock). Admin can read it in the admin panel.");
    setSubject("");
    setMsg("");
  };

  return (
    <div className="form-box">
      <h2>Contact Admin</h2>
      <div className="small-note">
        Student ID: {student?.studentId} | {student?.firstName} {student?.lastName}
      </div>

      {status && <div className="success">{status}</div>}

      <form onSubmit={handleSend}>
        <div className="form-field">
          <label>Subject</label>
          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />
        </div>

        <div className="form-field">
          <label>Message</label>
          <textarea
            value={msg}
            rows={4}
            onChange={(e) => setMsg(e.target.value)}
            required
          />
        </div>

        <button className="btn-primary" type="submit">
          Send
        </button>
      </form>
    </div>
  );
}
