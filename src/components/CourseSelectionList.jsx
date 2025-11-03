// Dylan Retana (ID: 467710)
// Shows selected courses with remove button

import React from "react";

export default function CourseSelectionList({ selected, onRemove }) {
  return (
    <div className="course-list">
      {selected.length === 0 && (
        <div className="small-note">No courses selected yet.</div>
      )}

      {selected.map((c) => (
        <div className="course-row" key={c.code}>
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

          <div className="row-actions">
            <button
              className="btn-secondary"
              onClick={() => onRemove(c.code)}
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
