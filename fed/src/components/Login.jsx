import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login({ onLogin }) {
  const nav = useNavigate();

  const [form, setForm] = useState({ username: "", password: "" });

  const handle = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const login = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const match = users.find(
      (u) => u.username === form.username && u.password === form.password
    );

    if (!match) return alert("Invalid username or password!");

    onLogin(match);

    if (match.role === "student") nav("/student");
    else nav("/teacher");
  };

  return (
    <div className="container">
      <h1 className="title">Login</h1>

      <input name="username" placeholder="Username" onChange={handle} />
      <input name="password" type="password" placeholder="Password" onChange={handle} />

      <button className="button" onClick={login}>Login</button>

      <p style={{ marginTop: 20 }}>
        No account? <Link to="/signup">Signup</Link>
      </p>
    </div>
  );
}
