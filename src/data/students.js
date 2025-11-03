// Dylan Retana (ID: 467710)
// In-memory mock 'database' of students.
// NOTE: Plain text password here ONLY for Assignment 1 (frontend only).
// In Assignment 2, this goes to backend with proper security.

export const initialStudents = [
  {
    studentId: "S100001",
    firstName: "Dylan",
    lastName: "Retana",
    email: "dylan@example.com",
    phone: "403-000-0000",
    birthday: "2000-01-01",
    department: "SD",
    program: "Software Development - Diploma (2 years)",
    username: "dylanr",
    password: "pass123",
    isAdmin: false
  },
  {
    studentId: "ADMIN001",
    firstName: "Admin",
    lastName: "User",
    email: "admin@example.com",
    phone: "403-999-9999",
    birthday: "1990-01-01",
    department: "SD",
    program: "N/A",
    username: "admin",
    password: "admin123",
    isAdmin: true
  }
];
