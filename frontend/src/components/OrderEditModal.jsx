import React, { useState, useEffect } from "react";
import { api } from "../api.js";
import OrderItemsBlock from "../components/OrderItemsBlock";

export default function OrderEditModal({ open, onClose, order, token, onSaved }) {
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open && order) setForm(order);
  }, [open, order]);

  if (!open) return null;

  const change = (k, v) => setForm(s => ({ ...s, [k]: v }));

  const save = async () => {
    setSaving(true);
    try {
      const res = await api(token).put(`/orders/${order.id}`, form);
      if (res.id) {
        onSaved && onSaved(res);
        onClose();
      }
    } catch (e) {
      alert("Помилка збереження");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "20px 30px",
          borderRadius: 12,
          width: "95%",
          maxWidth: 800,
          maxHeight: "90vh",
          overflowY: "auto",
          boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
        }}
      >
        <h3 style={{ marginBottom: 15 }}>
          Редагування замовлення #{order?.id}
        </h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 10,
          }}
        >
          <div>
            <label>Назва</label>
            <input
              value={form.title || ""}
              onChange={e => change("title", e.target.value)}
              style={{ width: "100%" }}
            />
          </div>

          <div>
            <label>Клієнт ID</label>
            <input
              value={form.client_id || ""}
              onChange={e => change("client_id", e.target.value)}
              style={{ width: "100%" }}
            />
          </div>

          <div>
            <label>Статус ID</label>
            <input
              value={form.status_id || ""}
              onChange={e => change("status_id", e.target.value)}
              style={{ width: "100%" }}
            />
          </div>

          <div>
            <label>Місто доставки</label>
            <input
              value={form.delivery_city || ""}
              onChange={e => change("delivery_city", e.target.value)}
              style={{ width: "100%" }}
            />
          </div>

          <div>
            <label>Продукт</label>
            <input
              value={form.product_name || ""}
              onChange={e => change("product_name", e.target.value)}
              style={{ width: "100%" }}
            />
          </div>

          <div>
            <label>Колір</label>
            <input
              value={form.color || ""}
              onChange={e => change("color", e.target.value)}
              style={{ width: "100%" }}
            />
          </div>

          <div>
            <label>Ціна</label>
            <input
              type="number"
              value={form.price_total || ""}
              onChange={e => change("price_total", e.target.value)}
              style={{ width: "100%" }}
            />
          </div>

          <div>
            <label>Баланс</label>
            <input
              type="number"
              value={form.balance || ""}
              onChange={e => change("balance", e.target.value)}
              style={{ width: "100%" }}
            />
          </div>

          <div style={{ gridColumn: "1 / -1" }}>
            <label>Коментар</label>
            <textarea
              value={form.comment || ""}
              onChange={e => change("comment", e.target.value)}
              style={{ width: "100%", minHeight: 60 }}
            />
          </div>
        </div>

        <div style={{ marginTop: 20 }}>
          <h4>🧾 Позиції замовлення</h4>
          <OrderItemsBlock orderId={order.id} token={token} />
        </div>

        <div style={{ textAlign: "right", marginTop: 20 }}>
          <button onClick={onClose}>Скасувати</button>
          <button
            onClick={save}
            disabled={saving}
            style={{
              marginLeft: 10,
              background: "#007bff",
              color: "#fff",
              padding: "6px 14px",
              borderRadius: 6,
              border: "none",
              cursor: "pointer",
            }}
          >
            Зберегти
          </button>
        </div>
      </div>
    </div>
  );
}
