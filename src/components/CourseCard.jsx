// Dylan Retana (ID: 467710)
// Displays one course row with Add button

import React from "react";

export default function CourseCard({ course, onAdd }) {
  return (
    <div className="course-row">
      <div className="row-top">
        <div>
          {course.code} - {course.name}
        </div>
        <div className="badge">{course.term}</div>
      </div>

      <div className="row-mid">
        {course.startDate} → {course.endDate}
      </div>

      <div className="row-mid">{course.description}</div>

      {onAdd && (
        <div className="row-actions">
          <button
            className="btn-primary"
            onClick={() => onAdd(course)}
          >
            Add Course
          </button>
        </div>
      )}
    </div>
  );
}
