import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);

  // Fetch users from the API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        console.log("✅ Users fetched:", data);        // 1️⃣ Console them
        console.table(data);                           // 2️⃣ Console.table
        setUsers(data);
      })
      .catch((error) => console.error("❌ Error:", error));
  }, []);

  return (
    <div className="App">
      <h1>📋 Users List</h1>

      {/* 3️⃣ Render users (id, name, username) */}
      <div className="users-container">
        {users.map((user) => (
          <div key={user.id} className="user-card">
            <h2>{user.name}</h2>
            <p><strong>ID:</strong> {user.id}</p>
            <p><strong>Username:</strong> {user.username}</p>

            {/* 5️⃣ Render extra info */}
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
            <p><strong>Website:</strong> {user.website}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
