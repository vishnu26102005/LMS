import { useState } from "react";

function AddPage() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");

  const addUser = () => {
    if (name === "") return;
    setUsers([...users, name]);
    setName("");
  };

  return (
    <div className="dashboard-card">
      <h1>Users</h1>
      <p>Total Users: {users.length}</p>

      <input
        placeholder="Enter user name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={addUser}>Add User</button>

      <ul>
        {users.map((u, i) => (
          <li key={i}>{u}</li>
        ))}
      </ul>
    </div>
  );
}

export default AddPage;
