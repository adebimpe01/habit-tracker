"use client";

import { useEffect, useState } from "react";
import { getUsers } from "@/lib/storage";

export default function UsersDebug() {
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    setUsers(getUsers());
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Registered Users</h1>

      {users.length === 0 ? (
        <p>No users found</p>
      ) : (
        users.map((user, i) => (
          <div key={i} style={{ marginBottom: 10 }}>
            <p>Email: {user.email}</p>
            <p>Password: {user.password}</p>
          </div>
        ))
      )}
    </div>
  );
}