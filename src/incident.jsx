import React from "react";

const Incident = ({ item, onView, onEdit, onRemove, isDark }) => {
  return (
    <div
      style={{
        border: `1px solid ${isDark ? "#334155" : "#cbd5e1"}`,
        borderRadius: "10px",
        padding: "20px",
        marginBottom: "15px",
        background: isDark ? "#1e293b" : "#f1f5f9",
        transition: "0.3s ease",
      }}
    >
      <h3 style={{ marginBottom: "10px" }}>🔹 {item.id}</h3>
      <p><strong>Priority:</strong> {item.priority}</p>
      <p><strong>Severity:</strong> {item.severity}</p>
      <p><strong>Status:</strong> {item.status}</p>

      <div style={{ marginTop: "15px" }}>
        <button onClick={() => onView(item)} style={btnStyle("#3b82f6")}>👁 View</button>
        <button onClick={() => onEdit(item)} style={btnStyle("#f59e0b")}>✏ Edit</button>
        <button onClick={() => onRemove(item.id)} style={btnStyle("#ef4444")}>🗑 Delete</button>
      </div>
    </div>
  );
};

const btnStyle = (bg) => ({
  background: bg,
  color: "#fff",
  border: "none",
  padding: "8px 12px",
  marginRight: "10px",
  borderRadius: "6px",
  cursor: "pointer",
});

export default Incident;
