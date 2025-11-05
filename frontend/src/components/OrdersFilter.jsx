import React, { useEffect, useState } from "react";
import { api } from "../api.js";

export default function OrdersFilter({ token, filters, setFilters }) {
  const [clients, setClients] = useState([]);
  const [statuses, setStatuses] = useState([]);

  useEffect(() => {
    api(token).get("/clients").then((d) => setClients(d.data || []));
    api(token).get("/statuses").then((d) => setStatuses(d.data || []));
  }, [token]);

  const handle = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  const reset = () => setFilters({ q: "", client_id: "", status_id: "", date_from: "", date_to: "", due_from: "", due_to: "" });

  return (
    <div style={{ background: "#f5f5f5", padding: 10, marginBottom: 10, borderRadius: 6 }}>
      <h4>Фільтри</h4>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        <input name="q" value={filters.q} onChange={handle} placeholder="Пошук по номеру або назві" />
        <select name="client_id" value={filters.client_id} onChange={handle}>
          <option value="">Всі клієнти</option>
          {clients.map((c) => (
            <option key={c.id} value={c.id}>{c.org_name || c.contact_name}</option>
          ))}
        </select>
        <select name="status_id" value={filters.status_id} onChange={handle}>
          <option value="">Всі статуси</option>
          {statuses.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
        <label>Створено з <input type="date" name="date_from" value={filters.date_from} onChange={handle} /></label>
        <label>по <input type="date" name="date_to" value={filters.date_to} onChange={handle} /></label>
        <label>Готовність з <input type="date" name="due_from" value={filters.due_from} onChange={handle} /></label>
        <label>по <input type="date" name="due_to" value={filters.due_to} onChange={handle} /></label>
        <button onClick={reset}>Очистити</button>
      </div>
    </div>
  );
}
