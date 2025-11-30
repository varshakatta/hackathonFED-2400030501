import { useState } from "react";

export default function EditStudent({ student, index, onSave }) {
  const [form, setForm] = useState(student);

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

  return (
    <div className="card">
      <h2>Edit Student</h2>

      <input name="name" defaultValue={form.name} onChange={handle} />

      <input name="math" type="number" defaultValue={form.marks.math} onChange={handle} />
      <input name="science" type="number" defaultValue={form.marks.science} onChange={handle} />
      <input name="english" type="number" defaultValue={form.marks.english} onChange={handle} />

      <button className="button" onClick={() => onSave(form)}>Save Changes</button>
    </div>
  );
}
