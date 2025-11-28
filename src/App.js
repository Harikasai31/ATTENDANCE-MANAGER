import React, { useReducer } from "react";
import "./index.css";

// 1. Initial students list
const initialStudents = [
  { id: 1, name: "Alice", status: "None" },
  { id: 2, name: "Bob", status: "None" },
  { id: 3, name: "Charlie", status: "None" },
  { id: 4, name: "David", status: "None" },
];

// 2. Reducer function to handle multiple actions
function attendanceReducer(state, action) {
  switch (action.type) {
    case "MARK_PRESENT":
      return state.map((student) =>
        student.id === action.payload.id
          ? { ...student, status: "Present" }
          : student
      );

    case "MARK_ABSENT":
      return state.map((student) =>
        student.id === action.payload.id
          ? { ...student, status: "Absent" }
          : student
      );

    case "RESET_ALL":
      return state.map((student) => ({
        ...student,
        status: "None",
      }));

    default:
      return state;
  }
}

function App() {
  // 3. useReducer hook
  const [students, dispatch] = useReducer(attendanceReducer, initialStudents);

  // 4. Summary counts
  const totalPresent = students.filter((s) => s.status === "Present").length;
  const totalAbsent = students.filter((s) => s.status === "Absent").length;

  return (
    <div className="app-container">
      <h2>Classroom Attendance</h2>

      {/* Reset Button */}
      <button
        className="reset-btn"
        onClick={() => dispatch({ type: "RESET_ALL" })}
      >
        Reset All
      </button>

      {/* Summary */}
      <div className="summary">
        Present: {totalPresent} | Absent: {totalAbsent} | Total:{" "}
        {students.length}
      </div>

      {/* Students List */}
      {students.map((student) => {
        let statusClass = "status-none";
        if (student.status === "Present") statusClass = "status-present";
        if (student.status === "Absent") statusClass = "status-absent";

        return (
          <div className="student-row" key={student.id}>
            <div className="student-info">
              <div>
                <strong>{student.name}</strong>
              </div>
              <div className={`status-pill ${statusClass}`}>
                {student.status}
              </div>
            </div>

            <div>
              <button
                className="present-btn"
                onClick={() =>
                  dispatch({
                    type: "MARK_PRESENT",
                    payload: { id: student.id },
                  })
                }
              >
                Present
              </button>

              <button
                className="absent-btn"
                style={{ marginLeft: "6px" }}
                onClick={() =>
                  dispatch({
                    type: "MARK_ABSENT",
                    payload: { id: student.id },
                  })
                }
              >
                Absent
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default App;
