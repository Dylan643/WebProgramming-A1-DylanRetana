// Dylan Retana (ID: 467710)
// CoursesPage.jsx
// Allows searching courses by code or name

import React, { useState } from "react";

export default function CoursesPage({ courses }) {
  const [search, setSearch] = useState("");

  const filtered = courses.filter((c) => {
    const term = (c.code + " " + c.name).toLowerCase();
    return term.includes(search.toLowerCase());
  });

  return (
    <div>
      <h2>Courses</h2>
      <p className="small-note">
        Non-users can view all courses. Students can also search.
      </p>

      <div className="form-field" style={{ maxWidth: "300px" }}>
        <label>Search by code or name:</label>
        <input
          placeholder="e.g. SODV1201 or Web"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="course-list">
        {filtered.map((c) => (
          <div key={c.code} className="course-row">
            <div className="row-top">
              <div>
                {c.code} - {c.name}
              </div>
              <div className="badge">{c.term}</div>
            </div>

            <div className="row-mid">
              {c.startDate} → {c.endDate}
            </div>

            <div className="row-mid">{c.description}</div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="warning">No matching courses.</div>
        )}
      </div>
    </div>
  );
}
