// Student.jsx
import React from "react";
import "./StudentList.css";

const StudentList = () => {
  // Sample student data
  const students = [
    { id: 1, name: "Sharmilee", marks: 75 },
    { id: 2, name: "Banu", marks: 45 },
    { id: 3, name: "Charlie", marks: 88 },
    { id: 4, name: "Dharun", marks: 30 },
    { id: 5, name: "Nirmala", marks: 55 },
  ];

  return (
    <div className="card">
      <h2>Mini Project 1: Student List</h2>

      <ul>
        {students.map((student) => (
          <li
            key={student.id}
            className={student.marks > 50 ? "highlight" : ""}
          >
            {student.name} – {student.marks} marks
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudentList;
