// Dylan Retana (ID: 467710)
// SODV2201 - Assignment 1 (Frontend / React)
// App.jsx: main app component, router, and simple 'auth'/state
// References:
// useState (React State): https://react.dev/reference/react/useState
// React Router: https://reactrouter.com/en/main/start/tutorial

import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";

import SignupPage from "./pages/SignupPage";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import ProgramsPage from "./pages/ProgramsPage";
import CoursesPage from "./pages/CoursesPage";
import RegisterPage from "./pages/RegisterPage";
import ContactPage from "./pages/ContactPage";
import AdminCoursesPage from "./pages/AdminCoursesPage";
import AdminStudentsPage from "./pages/AdminStudentsPage";
import AdminMessagesPage from "./pages/AdminMessagesPage";

import { programsData } from "./data/programs";
import { coursesData } from "./data/courses";
import { initialStudents } from "./data/students";

export default function App() {
  // all students in the 'system'
  const [students, setStudents] = useState(initialStudents);

  // courses data (can be modified by admin)
  const [courses, setCourses] = useState(coursesData);

  // contact messages submitted by students
  const [messages, setMessages] = useState([]);

  // currently logged-in student (null if not logged in)
  const [currentStudent, setCurrentStudent] = useState(null);

  // handle signup from SignupPage
  const handleSignup = (newStudent) => {
    setStudents((prev) => [...prev, newStudent]);
    setCurrentStudent(newStudent);
  };

  // handle login from LoginPage
  const handleLogin = (username, password) => {
    const match = students.find(
      (s) => s.username === username && s.password === password
    );
    if (match) {
      setCurrentStudent(match);
      return { ok: true, student: match };
    } else {
      return { ok: false, message: "Invalid username or password" };
    }
  };

  // simple logout
  const handleLogout = () => {
    setCurrentStudent(null);
  };

  // handle contact form submission
  const handleContactSubmit = (message) => {
    setMessages((prev) => [...prev, message]);
  };

  return (
    <div className="app-shell">
      <Navbar
        isLoggedIn={!!currentStudent}
        isAdmin={currentStudent?.isAdmin}
        onLogout={handleLogout}
      />

      <div className="page-wrapper">
        <Routes>
          <Route
            path="/"
            element={<Navigate to="/programs" replace />}
          />

          <Route
            path="/signup"
            element={<SignupPage onSignup={handleSignup} />}
          />

          <Route
            path="/login"
            element={
              <LoginPage
                onLogin={handleLogin}
              />
            }
          />

          <Route
            path="/dashboard"
            element={
              currentStudent ? (
                <DashboardPage student={currentStudent} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          <Route
            path="/programs"
            element={<ProgramsPage programs={programsData} />}
          />

          <Route
            path="/courses"
            element={<CoursesPage courses={courses} />}
          />

          <Route
            path="/register"
            element={
              currentStudent && !currentStudent.isAdmin ? (
                <RegisterPage
                  courses={courses}
                  student={currentStudent}
                />
              ) : currentStudent?.isAdmin ? (
                <Navigate to="/admin/courses" replace />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          <Route
            path="/contact"
            element={
              currentStudent && !currentStudent.isAdmin ? (
                <ContactPage 
                  student={currentStudent}
                  onSubmit={handleContactSubmit}
                />
              ) : currentStudent?.isAdmin ? (
                <Navigate to="/admin/messages" replace />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin/courses"
            element={
              currentStudent?.isAdmin ? (
                <AdminCoursesPage
                  courses={courses}
                  setCourses={setCourses}
                  students={students}
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          <Route
            path="/admin/students"
            element={
              currentStudent?.isAdmin ? (
                <AdminStudentsPage students={students} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          <Route
            path="/admin/messages"
            element={
              currentStudent?.isAdmin ? (
                <AdminMessagesPage messages={messages} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* fallback */}
          <Route path="*" element={<div>Page not found</div>} />
        </Routes>
      </div>
    </div>
  );
}
