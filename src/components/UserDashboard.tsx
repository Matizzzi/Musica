// src/components/UserDashboard.tsx
import { useEffect, useState } from "react";

interface ApiUser {
  id: number;
  username: string;
  email: string;
  date_joined: string;
  last_login: string | null;
}

function UserDashboard() {
  const [users, setUsers] = useState<ApiUser[]>([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    fetch("http://127.0.0.1:8000/api/users/", {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
      .then(async (res) => {
        if (!res.ok) {
          throw new Error("Error al obtener usuarios");
        }
        const data: ApiUser[] = await res.json();
        setUsers(data);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h1>Usuarios</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Email (username)</th>
            <th>Fecha creación</th>
            <th>Último login</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.username}</td>
              <td>{u.date_joined}</td>
              <td>{u.last_login ?? "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserDashboard;
