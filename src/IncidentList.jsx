import React, { useState } from "react";
import Incident from "./Incident";

const IncidentList = ({ data, onAdd, onRemove, onEdit, onView, isDark }) => {
  const [form, setForm] = useState({ id: "", priority: "low", severity: "1", status: "open" });

  const changeHandler = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const submitHandler = (e) => {
    e.preventDefault();
    if (!form.id.trim()) {
      alert("Please enter an ID!");
      return;
    }
    onAdd(form);
    setForm({ id: "", priority: "low", severity: "1", status: "open" });
  };

  return (
    <section>
      <h2>Create New Incident</h2>
      <form onSubmit={submitHandler} style={{ marginBottom: "25px", padding: "15px", borderRadius: "8px", background: isDark ? "#1e293b" : "#f8fafc" }}>
        <input type="text" name="id" value={form.id} placeholder="INC-000" onChange={changeHandler} style={inputStyle} />
        <select name="priority" value={form.priority} onChange={changeHandler} style={inputStyle}>
          <option>low</option>
          <option>medium</option>
          <option>high</option>
          <option>critical</option>
        </select>
        <input name="severity" value={form.severity} onChange={changeHandler} placeholder="Severity" style={inputStyle} />
        <input name="status" value={form.status} onChange={changeHandler} placeholder="Status" style={inputStyle} />
        <button type="submit" style={btnAdd}>➕ Add Incident</button>
      </form>

      <h2>Incident List</h2>
      {data.length === 0 ? (
        <p>No incidents found</p>
      ) : (
        data.map((item) => (
          <Incident key={item.id} item={item} onView={onView} onEdit={onEdit} onRemove={onRemove} isDark={isDark} />
        ))
      )}
    </section>
  );
};

const inputStyle = {
  margin: "5px",
  padding: "8px",
  borderRadius: "6px",
  border: "1px solid #94a3b8",
};

const btnAdd = {
  background: "#10b981",
  color: "#fff",
  border: "none",
  padding: "10px 15px",
  marginLeft: "10px",
  borderRadius: "6px",
  cursor: "pointer",
};

export default IncidentList;
