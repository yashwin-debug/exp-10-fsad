import React, { useState } from "react";
import "./StudentManager.css";

function StudentManager() {

  const initialStudents = [
    { id: 2400031000, name: "Rahul", course: "CSE" },
    { id: 2400031001, name: "Sneha", course: "AI&DS" },
    { id: 2400031002, name: "Arjun", course: "IT" },
    { id: 2400031003, name: "Priya", course: "CS" },
    { id: 2400031004, name: "Kiran", course: "CSE" }
  ];

  const [students, setStudents] = useState(initialStudents);

  const [newStudent, setNewStudent] = useState({
    id: "",
    name: "",
    course: ""
  });

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewStudent({ ...newStudent, [name]: value });
  };

  // Add student
  const addStudent = () => {
    if (!newStudent.id || !newStudent.name || !newStudent.course) {
      alert("Please fill all fields");
      return;
    }

    setStudents([...students, newStudent]);
    setNewStudent({ id: "", name: "", course: "" });
  };

  // Delete student
  const deleteStudent = (id) => {
    const updated = students.filter((student) => student.id !== id);
    setStudents(updated);
  };

  return (
    <div className="container">
      <h2>Student Manager</h2>

      {/* Input Fields */}
      <div className="form">
        <input
          type="text"
          name="id"
          placeholder="ID"
          value={newStudent.id}
          onChange={handleChange}
        />
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={newStudent.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="course"
          placeholder="Course"
          value={newStudent.course}
          onChange={handleChange}
        />
        <button onClick={addStudent}>Add Student</button>
      </div>

      {/* Student List */}
      {students.length === 0 ? (
        <p>No students available</p>
      ) : (
        <ul>
          {students.map((student) => (
            <li key={student.id}>
              {student.id} - {student.name} - {student.course}
              <button onClick={() => deleteStudent(student.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default StudentManager;
