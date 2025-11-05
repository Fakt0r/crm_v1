import React, { useEffect, useState } from "react";
import { useAuth } from "../state/auth.jsx";
import { api } from "../api.js";

export default function Clients() {
  const { token } = useAuth();
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ org_name: "", contact_name: "", email: "", phone: "" });
  const [error, setError] = useState("");

  const loadClients = async () => {
    setLoading(true);
    try {
      const data = await api(token).get("/clients");
      setClients(data.data || []);
    } catch (err) {
      console.error(err);
      setError("Помилка завантаження клієнтів");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadClients(); }, []);

  const addClient = async (e) => {
    e.preventDefault();
    try {
      await api(token).post("/clients", form);
      setShowAdd(false);
      setForm({ org_name: "", contact_name: "", email: "", phone: "" });
      loadClients();
    } catch (err) {
      setError("Не вдалося додати клієнта");
    }
  };

  const deleteClient = async (id) => {
    if (!window.confirm("Видалити клієнта?")) return;
    try {
      await api(token).del(`/clients/${id}`);
      loadClients();
    } catch (err) {
      setError("Помилка при видаленні");
    }
  };

  return (
    <div style={{ padding: 20, fontFamily: "system-ui" }}>
      <h2>Клієнти</h2>
      {error && <div style={{ color: "crimson" }}>{error}</div>}
      <button onClick={() => setShowAdd(!showAdd)} style={{ marginBottom: 10 }}>
        {showAdd ? "Скасувати" : "+ Додати клієнта"}
      </button>

      {showAdd && (
        <form onSubmit={addClient} style={{ marginBottom: 20 }}>
          <input placeholder="Організація" value={form.org_name}
            onChange={e => setForm({ ...form, org_name: e.target.value })} required />
          <input placeholder="Контактна особа" value={form.contact_name}
            onChange={e => setForm({ ...form, contact_name: e.target.value })} required />
          <input placeholder="Email" value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })} />
          <input placeholder="Телефон" value={form.phone}
            onChange={e => setForm({ ...form, phone: e.target.value })} />
          <button type="submit">Зберегти</button>
        </form>
      )}

      {loading ? (
        <p>Завантаження...</p>
      ) : (
        <table width="100%" cellPadding="6" style={{ borderCollapse: "collapse" }}>
          <thead style={{ background: "#f2f2f2" }}>
            <tr>
              <th>ID</th>
              <th>Організація</th>
              <th>Контакт</th>
              <th>Email</th>
              <th>Телефон</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {clients.map((c) => (
              <tr key={c.id} style={{ borderTop: "1px solid #ddd" }}>
                <td>{c.id}</td>
                <td>{c.org_name}</td>
                <td>{c.contact_name}</td>
                <td>{c.email}</td>
                <td>{c.phone}</td>
                <td>
                  <button onClick={() => deleteClient(c.id)}>🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
