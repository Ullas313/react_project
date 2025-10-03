import React, { useReducer } from "react";
import IncidentList from "./IncidentList";

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [...state, action.payload];
    case "REMOVE":
      return state.filter((i) => i.id !== action.payload);
    case "EDIT":
      return state.map((i) =>
        i.id === action.payload.id ? action.payload : i
      );
    default:
      return state;
  }
};

const initialData = [
  { id: "INC-1001", priority: "high", severity: "2", status: "open" },
  { id: "INC-1002", priority: "medium", severity: "1", status: "in progress" },
];

const IncidentPage = ({ isDark }) => {
  const [incidents, dispatch] = useReducer(reducer, initialData);

  const add = (incident) => dispatch({ type: "ADD", payload: incident });
  const remove = (id) => dispatch({ type: "REMOVE", payload: id });
  const edit = (incident) => dispatch({ type: "EDIT", payload: incident });

  return (
    <main>
      <h1>Incident Management</h1>
      <IncidentList
        data={incidents}
        onAdd={add}
        onRemove={remove}
        onEdit={(item) => edit({ ...item, status: "In Progress" })}
        onView={(item) => alert(JSON.stringify(item, null, 2))}
        isDark={isDark}
      />
    </main>
  );
};

export default IncidentPage;
