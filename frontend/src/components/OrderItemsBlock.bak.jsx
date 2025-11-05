import React, { useEffect, useState } from "react";
import axios from "axios";

export default function OrderItemsBlock({ orderId, token }) {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState({ name: "", quantity: 1, price: 0, total: 0, comment: "" });
  const headers = { Authorization: `Bearer ${token}` };

  const load = () => {
    axios.get(`/api/orders/${orderId}/items`, { headers })
      .then(res => setItems(res.data))
      .catch(() => console.warn("Помилка завантаження позицій"));
  };

  useEffect(() => { if (orderId) load(); }, [orderId]);

  const addItem = () => {
    if (!newItem.name) return;
    axios.post(`/api/orders/${orderId}/items`, newItem, { headers })
      .then(() => { setNewItem({ name: "", quantity: 1, price: 0, total: 0, comment: "" }); load(); });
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

  return (
    <div style={{ marginTop: 10 }}>
      <table width="100%" border="1" cellPadding="4" style={{ borderCollapse: "collapse" }}>
        <thead style={{ background: "#f8f8f8" }}>
          <tr>
            <th>Назва</th>
            <th>Кількість</th>
            <th>Ціна</th>
            <th>Разом</th>
            <th>Коментар</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map(i => (
            <tr key={i.id}>
              <td><input value={i.name} onChange={e => updateItem(i.id, "name", e.target.value)} /></td>
              <td><input type="number" value={i.quantity} onChange={e => updateItem(i.id, "quantity", parseInt(e.target.value))} /></td>
              <td><input type="number" value={i.price} onChange={e => updateItem(i.id, "price", parseFloat(e.target.value))} /></td>
              <td>{i.total}</td>
              <td><input value={i.comment || ""} onChange={e => updateItem(i.id, "comment", e.target.value)} /></td>
              <td><button onClick={() => removeItem(i.id)}>🗑️</button></td>
            </tr>
          ))}
          <tr>
            <td><input placeholder="Назва" value={newItem.name} onChange={e => setNewItem({ ...newItem, name: e.target.value })} /></td>
            <td><input type="number" value={newItem.quantity} onChange={e => setNewItem({ ...newItem, quantity: parseInt(e.target.value) })} /></td>
            <td><input type="number" value={newItem.price} onChange={e => setNewItem({ ...newItem, price: parseFloat(e.target.value) })} /></td>
            <td>{newItem.price * newItem.quantity}</td>
            <td><input placeholder="Коментар" value={newItem.comment} onChange={e => setNewItem({ ...newItem, comment: e.target.value })} /></td>
            <td><button onClick={addItem}>➕</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
