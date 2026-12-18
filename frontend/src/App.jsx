import React, { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");

  async function loadUsers() {
    const response = await fetch("/api/users");
    const data = await response.json();
    setUsers(data);
  }

  async function addUser(event) {
    event.preventDefault();

    await fetch("/api/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        role: "Developer"
      })
    });

    setName("");
    await loadUsers();
  }

  useEffect(() => {
    loadUsers().catch(console.error);
  }, []);

  return (
    <main style={{ fontFamily: "Arial", padding: "30px" }}>
      <h1>My Dockerized MERN Application</h1>

      <p>React + Node.js + Express + MongoDB</p>

      <form onSubmit={addUser}>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter your name"
          required
        />

        <button type="submit">Add User</button>
      </form>

      <h2>Users from MongoDB</h2>

      {users.map((user) => (
        <p key={user._id}>
          {user.name} — {user.role}
        </p>
      ))}
    </main>
  );
}

export default App;
