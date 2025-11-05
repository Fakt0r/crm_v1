import React, { useEffect, useState } from "react";
import axios from "axios";

export default function OrderItemsBlock({ orderId, token }) {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState({ name: "", quantity: 1, price: 0, comment: "" });
  const [loading, setLoading] = useState(false);
  const headers = { Authorization: `Bearer ${token}` };

  const load = () => {
    setLoading(true);
    axios.get(`/api/orders/${orderId}/items`, { headers })
      .then(res => setItems(res.data))
      .catch(() => console.warn("Помилка завантаження позицій"))
      .finally(() => setLoading(false));
  };

  useEffect(() => { if (orderId) load(); }, [orderId]);

  const addItem = () => {
    if (!newItem.name) return;
    const data = { ...newItem, total: newItem.price * newItem.quantity };
    axios.post(`/api/orders/${orderId}/items`, data, { headers })
      .then(() => {
        setNewItem({ name: "", quantity: 1, price: 0, comment: "" });
        load();
      });
  };

  const updateItem = (id, field, value) => {
    const item = items.find(i => i.id === id);
    if (!item) return;
    const updated = { ...item, [field]: value };
    updated.total = updated.price * updated.quantity;
    setItems(s => s.map(i => (i.id === id ? updated : i)));
    axios.put(`/api/items/${id}`, updated, { headers }).then(load);
  };

  const removeItem = (id) => {
    axios.delete(`/api/items/${id}`, { headers }).then(load);
  };

  const refreshTotals = () => {
    axios.get(`/api/orders/${orderId}/items`, { headers })
      .then(res => {
        setItems(res.data);
        alert("✅ Суму оновлено!");
      });
  };

  // підрахунок загальної суми
  const totalSum = items.reduce((sum, i) => sum + (i.price * i.quantity), 0);

  return (
    <div style={{ marginTop: 15 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h4 style={{ margin: 0 }}>🧾 Позиції замовлення</h4>
        <button onClick={refreshTotals} style={{ background: "#eaeaea", borderRadius: 6, padding: "4px 10px", cursor: "pointer" }}>🔄 Оновити суму</button>
      </div>

      {loading ? (
        <p style={{ color: "#666" }}>Завантаження...</p>
      ) : (
        <table width="100%" style={{ borderCollapse: "collapse", marginTop: 10 }}>
          <thead style={{ background: "#f8f8f8", textAlign: "left" }}>
            <tr>
              <th style={{ padding: 6 }}>Назва</th>
              <th style={{ padding: 6, width: 80 }}>К-сть</th>
              <th style={{ padding: 6, width: 100 }}>Ціна</th>
              <th style={{ padding: 6, width: 100 }}>Разом</th>
              <th style={{ padding: 6 }}>Коментар</th>
              <th style={{ width: 50 }}></th>
            </tr>
          </thead>
          <tbody>
            {items.map(i => (
              <tr key={i.id} style={{ borderTop: "1px solid #ddd" }}>
                <td><input value={i.name} onChange={e => updateItem(i.id, "name", e.target.value)} style={{ width: "100%" }} /></td>
                <td><input type="number" min="1" value={i.quantity} onChange={e => updateItem(i.id, "quantity", parseInt(e.target.value))} style={{ width: "100%" }} /></td>
                <td><input type="number" min="0" value={i.price} onChange={e => updateItem(i.id, "price", parseFloat(e.target.value))} style={{ width: "100%" }} /></td>
                <td style={{ textAlign: "right" }}>{(i.price * i.quantity).toFixed(2)} ₴</td>
                <td><input value={i.comment || ""} onChange={e => updateItem(i.id, "comment", e.target.value)} style={{ width: "100%" }} /></td>
                <td><button onClick={() => removeItem(i.id)} style={{ background: "none", border: "none", cursor: "pointer" }}>🗑️</button></td>
              </tr>
            ))}

            <tr style={{ borderTop: "2px solid #aaa", background: "#fcfcfc" }}>
              <td><input placeholder="Назва" value={newItem.name} onChange={e => setNewItem({ ...newItem, name: e.target.value })} style={{ width: "100%" }} /></td>
              <td><input type="number" value={newItem.quantity} min="1" onChange={e => setNewItem({ ...newItem, quantity: parseInt(e.target.value) })} style={{ width: "100%" }} /></td>
              <td><input type="number" value={newItem.price} min="0" onChange={e => setNewItem({ ...newItem, price: parseFloat(e.target.value) })} style={{ width: "100%" }} /></td>
              <td style={{ textAlign: "right" }}>{(newItem.price * newItem.quantity).toFixed(2)} ₴</td>
              <td><input placeholder="Коментар" value={newItem.comment} onChange={e => setNewItem({ ...newItem, comment: e.target.value })} style={{ width: "100%" }} /></td>
              <td><button onClick={addItem} style={{ background: "#007bff", color: "#fff", borderRadius: 6, padding: "4px 10px", border: "none", cursor: "pointer" }}>➕</button></td>
            </tr>

            {/* ПІДСУМОК */}
            <tr style={{ background: "#f0f0f0", borderTop: "2px solid #999" }}>
              <td colSpan="3" style={{ textAlign: "right", fontWeight: "bold", padding: "6px 10px" }}>Разом:</td>
              <td colSpan="3" style={{ fontWeight: "bold", color: "#007bff" }}>{totalSum.toFixed(2)} ₴</td>
            </tr>
          </tbody>
        </table>
      )}
    </div>
  );
}
