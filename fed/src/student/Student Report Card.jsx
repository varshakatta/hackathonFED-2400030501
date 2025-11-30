export default function StudentReport({ user }) {
  const students = JSON.parse(localStorage.getItem("students")) || [];
  const me = students.find((s) => s.username === user.username);

  if (!me) return <p>No report card available.</p>;

  return (
    <div className="card">
      <h2>Report Card</h2>

      {Object.entries(me.marks).map(([sub, mark]) => (
        <p key={sub}>
          <b>{sub}:</b> {mark}
        </p>
      ))}
    </div>
  );
}
