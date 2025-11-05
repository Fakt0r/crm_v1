import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api.js";
import { useAuth } from "../state/auth.jsx";

export default function AddOrder() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [clients, setClients] = useState([]);
  const [statuses, setStatuses] = useState([
    { id: 1, name: "Новий" },
    { id: 2, name: "В роботі" },
    { id: 3, name: "Готово" },
  ]);
  const [form, setForm] = useState({
    client_id: "",
    title: "",
    description: "",
    status_id: 1,
  });
  const [msg, setMsg] = useState("");

  useEffect(() => {
    api(token).get("/clients").then((data) => {
      setClients(data.data || []);
    });
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api(token).post("/orders", form);
      if (res.id) {
        setMsg("✅ Замовлення створено!");
        setTimeout(() => navigate("/orders"), 1000);
      } else {
        throw new Error("❌ Помилка при створенні");
      }
    } catch (err) {
      console.error(err);
      setMsg("❌ Не вдалося створити замовлення");
    }
  };

  return (
    <div style={{ maxWidth: 500 }}>
      <h2>Створити нове замовлення</h2>
      {msg && <div style={{ marginBottom: 10 }}>{msg}</div>}
      <form onSubmit={handleSubmit}>
        <label>Клієнт:</label>
        <select
          value={form.client_id}
          onChange={(e) => setForm({ ...form, client_id: e.target.value })}
          required
          style={{ width: "100%", padding: 5, marginBottom: 10 }}
        >
          <option value="">— Оберіть клієнта —</option>
          {clients.map((c) => (
            <option key={c.id} value={c.id}>
              {c.contact_name || c.org_name || `Клієнт #${c.id}`}
            </option>
          ))}
        </select>

        <label>Назва:</label>
        <input
          type="text"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
          style={{ width: "100%", padding: 5, marginBottom: 10 }}
        />

        <label>Опис:</label>
        <textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          rows="3"
          style={{ width: "100%", padding: 5, marginBottom: 10 }}
        ></textarea>

        <label>Статус:</label>
        <select
          value={form.status_id}
          onChange={(e) => setForm({ ...form, status_id: e.target.value })}
          style={{ width: "100%", padding: 5, marginBottom: 10 }}
        >
          {statuses.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        <button
          type="submit"
          style={{
            background: "#5865F2",
            color: "#fff",
            padding: "8px 16px",
            border: "none",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          ➕ Створити
        </button>
      </form>
    </div>
  );
}
