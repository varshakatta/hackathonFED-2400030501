import { useState } from "react";
import ManageStudents from "../teacher/ManageStudents";
import AddStudent from "../teacher/AddStudent";

export default function TeacherDashboard({ logout }) {
  const [tab, setTab] = useState("manage");

  return (
    <div className="container">
      <h1 className="title">Teacher Panel</h1>

      <button className="button" onClick={() => setTab("add")}>Add Student</button>
      <button className="button" onClick={() => setTab("manage")}>Manage Students</button>

      {tab === "add" && <AddStudent />}
      {tab === "manage" && <ManageStudents />}

      <button style={{ marginTop: 20 }} className="button" onClick={logout}>Logout</button>
    </div>
  );
}
