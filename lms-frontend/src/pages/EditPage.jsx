import { useState } from "react";

function EditPage() {
  const [course, setCourse] = useState("");

  return (
    <div className="dashboard-card">
      <h1>Profile</h1>

      <select onChange={(e) => setCourse(e.target.value)}>
        <option value="">Select Course</option>
        <option>React</option>
        <option>Node</option>
        <option>Python</option>
      </select>

      {course && <p>Enrolled Course: {course}</p>}
    </div>
  );
}

export default EditPage;
