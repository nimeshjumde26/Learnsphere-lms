import React, { useEffect, useState } from "react";
import api from "../api/api";

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/api/admin/users");

      setUsers(response.data);
    } catch (err) {
      console.error("Failed to fetch users:", err);
      setError("Unable to load registered users.");
    } finally {
      setLoading(false);
    }
  };

  const getRoleStyle = (role) => {
    const colors = {
      ROLE_STUDENT: {
        background: "#dbeafe",
        color: "#1d4ed8"
      },
      ROLE_INSTRUCTOR: {
        background: "#dcfce7",
        color: "#15803d"
      },
      ROLE_ADMIN: {
        background: "#f3e8ff",
        color: "#7e22ce"
      },
      ROLE_PENDING_INSTRUCTOR: {
        background: "#fef3c7",
        color: "#b45309"
      }
    };

    return colors[role] || {
      background: "#e5e7eb",
      color: "#374151"
    };
  };

  return (
    <div style={pageStyle}>
      <h1>Manage Users</h1>

      <p style={{ color: "#64748b" }}>
        View all registered LearnSphere users and their roles.
      </p>

      <div style={summaryStyle}>
        <h3>Total Registered Users</h3>
        <h1>{users.length}</h1>
      </div>

      {loading ? (
        <p>Loading users...</p>
      ) : error ? (
        <div>
          <p style={{ color: "#dc2626" }}>{error}</p>

          <button onClick={fetchUsers}>
            Try Again
          </button>
        </div>
      ) : users.length === 0 ? (
        <p>No registered users found.</p>
      ) : (
        <div style={tableContainerStyle}>
          <table style={tableStyle}>
            <thead>
              <tr style={headerStyle}>
                <th style={cellStyle}>User ID</th>
                <th style={cellStyle}>Username</th>
                <th style={cellStyle}>Role</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td style={cellStyle}>{user.id}</td>

                  <td style={cellStyle}>
                    {user.username}
                  </td>

                  <td style={cellStyle}>
                    <span
                      style={{
                        ...roleBadgeStyle,
                        ...getRoleStyle(user.role)
                      }}
                    >
                      {user.role?.replace("ROLE_", "")}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const pageStyle = {
  padding: "30px",
  maxWidth: "1400px",
  margin: "0 auto"
};

const summaryStyle = {
  padding: "20px",
  marginTop: "25px",
  marginBottom: "25px",
  border: "1px solid #e2e8f0",
  borderRadius: "12px",
  backgroundColor: "#f8fafc",
  maxWidth: "250px"
};

const tableContainerStyle = {
  overflowX: "auto",
  border: "1px solid #e2e8f0",
  borderRadius: "12px"
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  textAlign: "left"
};

const headerStyle = {
  backgroundColor: "#eff6ff",
  color: "#1e40af"
};

const cellStyle = {
  padding: "16px",
  borderBottom: "1px solid #e2e8f0"
};

const roleBadgeStyle = {
  display: "inline-block",
  padding: "6px 12px",
  borderRadius: "20px",
  fontSize: "13px",
  fontWeight: "bold"
};

export default AdminUsers;
