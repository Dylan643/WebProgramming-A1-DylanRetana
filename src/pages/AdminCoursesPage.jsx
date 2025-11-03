// Dylan Retana (ID: 467710)
// AdminCoursesPage.jsx
// Admin can create, edit, delete, and search courses

import React, { useState } from "react";

export default function AdminCoursesPage({ courses, setCourses, students }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [editingCourse, setEditingCourse] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [message, setMessage] = useState("");

  // Form state for creating/editing courses
  const [formData, setFormData] = useState({
    code: "",
    name: "",
    term: "Winter",
    startDate: "",
    endDate: "",
    description: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormData({
      code: "",
      name: "",
      term: "Winter",
      startDate: "",
      endDate: "",
      description: ""
    });
    setEditingCourse(null);
    setShowCreateForm(false);
  };

  const handleCreateCourse = (e) => {
    e.preventDefault();
    
    // Check if course code already exists
    if (courses.find(c => c.code === formData.code)) {
      setMessage("Error: Course code already exists!");
      return;
    }

    const newCourse = { ...formData };
    setCourses((prev) => [...prev, newCourse]);
    setMessage("Course created successfully!");
    resetForm();
  };

  const handleEditCourse = (course) => {
    setEditingCourse(course);
    setFormData({ ...course });
    setShowCreateForm(false);
  };

  const handleUpdateCourse = (e) => {
    e.preventDefault();
    
    setCourses((prev) =>
      prev.map((c) => (c.code === editingCourse.code ? { ...formData } : c))
    );
    setMessage("Course updated successfully!");
    resetForm();
  };

  const handleDeleteCourse = (code) => {
    if (window.confirm(`Are you sure you want to delete course ${code}?`)) {
      setCourses((prev) => prev.filter((c) => c.code !== code));
      setMessage("Course deleted successfully!");
    }
  };

  // Filter courses based on search term
  const filteredCourses = courses.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get students registered for a specific course (mock data for now)
  const getRegisteredStudents = (courseCode) => {
    // In Assignment 2, this would query the backend
    return students.filter(s => !s.isAdmin).length;
  };

  return (
    <div>
      <h2>Admin - Course Management</h2>
      
      {message && (
        <div className={message.includes("Error") ? "warning" : "success"}>
          {message}
        </div>
      )}

      <div style={{ marginBottom: "20px" }}>
        <button
          className="btn-primary"
          onClick={() => {
            setShowCreateForm(true);
            setEditingCourse(null);
            resetForm();
          }}
        >
          + Create New Course
        </button>
      </div>

      {/* Create/Edit Form */}
      {(showCreateForm || editingCourse) && (
        <div className="card" style={{ marginBottom: "20px" }}>
          <div className="card-title">
            {editingCourse ? "Edit Course" : "Create New Course"}
          </div>
          <form onSubmit={editingCourse ? handleUpdateCourse : handleCreateCourse}>
            <div className="form-field">
              <label>Course Code *</label>
              <input
                type="text"
                name="code"
                value={formData.code}
                onChange={handleInputChange}
                disabled={!!editingCourse}
                required
              />
            </div>

            <div className="form-field">
              <label>Course Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-field">
              <label>Term *</label>
              <select
                name="term"
                value={formData.term}
                onChange={handleInputChange}
                required
              >
                <option value="Winter">Winter</option>
                <option value="Spring">Spring</option>
                <option value="Summer">Summer</option>
                <option value="Fall">Fall</option>
              </select>
            </div>

            <div className="form-field">
              <label>Start Date *</label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-field">
              <label>End Date *</label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-field">
              <label>Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows="3"
                required
              />
            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              <button type="submit" className="btn-primary">
                {editingCourse ? "Update Course" : "Create Course"}
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={resetForm}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search */}
      <div className="form-field" style={{ maxWidth: "400px", marginBottom: "20px" }}>
        <label>Search Courses</label>
        <input
          type="text"
          placeholder="Search by course name or code..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Courses List */}
      <div className="card">
        <div className="card-title">All Courses ({filteredCourses.length})</div>
        
        {filteredCourses.length === 0 && (
          <div className="small-note">No courses found.</div>
        )}

        {filteredCourses.map((course) => (
          <div
            key={course.code}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "5px"
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: "0 0 5px 0" }}>
                  {course.code} - {course.name}
                </h3>
                <p style={{ margin: "5px 0", fontSize: "0.9em", color: "#666" }}>
                  <strong>Term:</strong> {course.term} | 
                  <strong> Start:</strong> {course.startDate} | 
                  <strong> End:</strong> {course.endDate}
                </p>
                <p style={{ margin: "5px 0", fontSize: "0.9em" }}>
                  {course.description}
                </p>
                <p style={{ margin: "5px 0", fontSize: "0.85em", color: "#888" }}>
                  Registered Students: {getRegisteredStudents(course.code)} (mock)
                </p>
              </div>
              
              <div style={{ display: "flex", gap: "5px", marginLeft: "10px" }}>
                <button
                  className="btn-secondary"
                  onClick={() => handleEditCourse(course)}
                  style={{ fontSize: "0.85em", padding: "5px 10px" }}
                >
                  Edit
                </button>
                <button
                  className="btn-secondary"
                  onClick={() => handleDeleteCourse(course.code)}
                  style={{ 
                    fontSize: "0.85em", 
                    padding: "5px 10px",
                    backgroundColor: "#dc3545",
                    color: "white"
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
