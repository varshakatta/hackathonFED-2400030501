import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "student"
  });

  const handle = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const signup = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.find((u) => u.username === form.username)) {
      return alert("Username already exists!");
    }

    users.push(form);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup successful!");
    nav("/");
  };

  return (
    <div className="container">
      <h1 className="title">Signup</h1>

      <input name="username" placeholder="Username" onChange={handle} />
      <input name="password" type="password" placeholder="Password" onChange={handle} />

      <select name="role" onChange={handle}>
        <option value="student">Student</option>
        <option value="teacher">Teacher</option>
      </select>

      <button className="button" onClick={signup}>Signup</button>
    </div>
  );
}
