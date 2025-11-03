// Dylan Retana (ID: 467710)
// AdminMessagesPage.jsx
// Admin can view all messages submitted by students via the contact form

import React, { useState } from "react";

export default function AdminMessagesPage({ messages }) {
  const [selectedMessage, setSelectedMessage] = useState(null);

  return (
    <div>
      <h2>Admin - Student Messages</h2>
      <p className="small-note">
        View all messages submitted by students through the contact form.
      </p>

      <div className="card">
        <div className="card-title">
          Received Messages ({messages.length})
        </div>

        {messages.length === 0 && (
          <div className="small-note">No messages received yet.</div>
        )}

        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "5px",
              backgroundColor: selectedMessage === index ? "#e3f2fd" : "#f9f9f9",
              cursor: "pointer"
            }}
            onClick={() => setSelectedMessage(selectedMessage === index ? null : index)}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: "bold", marginBottom: "5px" }}>
                  From: {msg.studentName} ({msg.studentId})
                </div>
                <div style={{ fontSize: "0.85em", color: "#666", marginBottom: "5px" }}>
                  Subject: {msg.subject}
                </div>
                <div style={{ fontSize: "0.8em", color: "#999" }}>
                  Sent: {msg.timestamp}
                </div>
                
                {selectedMessage === index && (
                  <div style={{ 
                    marginTop: "10px", 
                    padding: "10px", 
                    backgroundColor: "white",
                    borderRadius: "3px",
                    border: "1px solid #e0e0e0"
                  }}>
                    <div style={{ fontSize: "0.85em", color: "#333", whiteSpace: "pre-wrap" }}>
                      {msg.message}
                    </div>
                  </div>
                )}
              </div>
              
              <div style={{ marginLeft: "10px", fontSize: "0.85em", color: "#666" }}>
                {selectedMessage === index ? "▼" : "▶"}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
