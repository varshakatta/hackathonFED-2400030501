import { useState } from "react";

export default function AddStudent() {
  const [form, setForm] = useState({
    username: "",
    name: "",
    marks: { math: 0, science: 0, english: 0 }
  });

  const handle = (e) => {
    const { name, value } = e.target;

    if (["math", "science", "english"].includes(name)) {
      setForm({
        ...form,
        marks: { ...form.marks, [name]: Number(value) }
      });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const save = () => {
    const students = JSON.parse(localStorage.getItem("students")) || [];
    students.push(form);
    localStorage.setItem("students", JSON.stringify(students));
    alert("Student added!");
  };

  return (
    <div className="card">
      <h2>Add Student</h2>

      <input name="username" placeholder="Login Username" onChange={handle} />
      <input name="name" placeholder="Full Name" onChange={handle} />

      <input name="math" type="number" placeholder="Math Marks" onChange={handle} />
      <input name="science" type="number" placeholder="Science Marks" onChange={handle} />
      <input name="english" type="number" placeholder="English Marks" onChange={handle} />

      <button className="button" onClick={save}>Save</button>
    </div>
  );
}
