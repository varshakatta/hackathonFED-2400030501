import StudentAnalysis from "../student/StudentAnalysis";
import StudentReport from "../student/StudentReport";

export default function StudentDashboard({ logout, user }) {
  return (
    <div className="container">
      <h1 className="title">Welcome, {user.username}</h1>

      <StudentAnalysis user={user} />
      <StudentReport user={user} />

      <button className="button" onClick={logout}>Logout</button>
    </div>
  );
}
