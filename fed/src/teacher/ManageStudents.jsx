import { useState } from "react";
import EditStudent from "./EditStudent";

export default function ManageStudents() {
  const [students, setStudents] = useState(
    JSON.parse(localStorage.getItem("students")) || []
  );

  const [editIndex, setEditIndex] = useState(null);

  const remove = (i) => {
    const updated = students.filter((_, idx) => idx !== i);
    setStudents(updated);
    localStorage.setItem("students", JSON.stringify(updated));
  };

  return (
    <div>
      {editIndex !== null ? (
        <EditStudent
          index={editIndex}
          student={students[editIndex]}
          onSave={(updatedStudent) => {
            const updated = [...students];
            updated[editIndex] = updatedStudent;
            setStudents(updated);
            localStorage.setItem("students", JSON.stringify(updated));
            setEditIndex(null);
          }}
        />
      ) : (
        students.map((s, i) => (
          <div key={i} className="card">
            <h3>{s.name}</h3>

            <p><b>Username:</b> {s.username}</p>

            {Object.entries(s.marks).map(([sub, mark]) => (
              <p key={sub}>{sub}: {mark}</p>
            ))}

            <button className="button" onClick={() => setEditIndex(i)}>Edit</button>
            <button className="button" onClick={() => remove(i)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
}
