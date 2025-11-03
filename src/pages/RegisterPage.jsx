// Dylan Retana (ID: 467710)
// RegisterPage.jsx
// Term selection + choose 2-5 courses
// Can't add same course twice in same term

import React, { useState } from "react";
import CourseCard from "../components/CourseCard";
import CourseSelectionList from "../components/CourseSelectionList";

const TERMS = ["Winter", "Spring", "Summer", "Fall"];

export default function RegisterPage({ courses, student }) {
  const [term, setTerm] = useState("Winter");
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [message, setMessage] = useState("");

  const availableCourses = courses.filter((c) => c.term === term);

  const addCourse = (course) => {
    setMessage("");

    // block duplicates in same term
    const already = selectedCourses.find((c) => c.code === course.code);
    if (already) {
        setMessage("You already added this course for this term.");
        return;
    }

    // block >5 courses
    if (selectedCourses.length >= 5) {
        setMessage("Maximum 5 courses per term.");
        return;
    }

    setSelectedCourses((prev) => [...prev, course]);
  };

  const removeCourse = (code) => {
    setMessage("");
    setSelectedCourses((prev) => prev.filter((c) => c.code != code));
  };

  const handleSubmitRegistration = () => {
    // must have at least 2
    if (selectedCourses.length < 2) {
      setMessage("You must register for at least 2 courses.");
      return;
    }

    // all good
    setMessage("Registration submitted (mock). This would save in backend in Assignment 2.");
  };

  return (
    <div>
      <h2>Course Registration</h2>
      <p className="small-note">
        Choose your term, add 2–5 courses, then register.
        You cannot register for the same course twice in the same term.
      </p>

      <div className="form-field" style={{ maxWidth: "200px" }}>
        <label>Select Term</label>
        <select value={term} onChange={(e) => setTerm(e.target.value)}>
          {TERMS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>

      {message && (
        <div className={message.startsWith("Registration submitted") ? "success" : "warning"}>
          {message}
        </div>
      )}

      <div className="flex-row" style={{ alignItems: "flex-start" }}>
        {/* left: available courses */}
        <div style={{ flex: "1 1 320px", minWidth: "280px" }}>
          <div className="card">
            <div className="card-title">Available {term} Courses</div>
            <div className="card-sub">Click "Add Course" to pick</div>

            {availableCourses.length === 0 && (
              <div className="small-note">No courses in this term.</div>
            )}

            {availableCourses.map((c) => (
              <CourseCard
                key={c.code}
                course={c}
                onAdd={addCourse}
              />
            ))}
          </div>
        </div>

        {/* right: selected courses */}
        <div style={{ flex: "1 1 320px", minWidth: "280px" }}>
          <div className="card">
            <div className="card-title">My Selected Courses</div>
            <div className="card-sub">
              {selectedCourses.length} course(s) chosen. Need 2–5.
            </div>

            <CourseSelectionList
              selected={selectedCourses}
              onRemove={removeCourse}
            />

            <button
              className="btn-primary"
              onClick={handleSubmitRegistration}
              style={{ marginTop: "10px" }}
            >
              Submit Registration
            </button>
          </div>
        </div>
      </div>

      <div className="small-note">
        Logged in as: {student?.firstName} ({student?.studentId})
      </div>
    </div>
  );
}
