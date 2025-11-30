export default function StudentAnalysis({ user }) {
  const students = JSON.parse(localStorage.getItem("students")) || [];
  const me = students.find((s) => s.username === user.username);

  if (!me) return <p>No student data found!</p>;

  const weak = Object.entries(me.marks)
    .filter(([sub, mark]) => mark < 60)
    .map(([sub]) => sub);

  return (
    <div className="card">
      <h2>Performance Analysis</h2>

      <p><b>Average:</b> {
        Math.round(
          Object.values(me.marks).reduce((a, b) => a + b) /
          Object.keys(me.marks).length
        )
      }</p>

      <p><b>Subjects to Improve:</b> {weak.length ? weak.join(", ") : "None 🎉"}</p>
    </div>
  );
}
