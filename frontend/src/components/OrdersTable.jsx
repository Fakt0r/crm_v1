import React, { useEffect, useState } from "react";
import { ordersApi } from "../api/ordersApi";

export default function OrdersTable({ token }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const api = ordersApi(token);
    api.getAll().then((res) => {
      setOrders(res);
      setLoading(false);
    });
  }, [token]);

  if (loading) return <p>Завантаження...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>📋 Замовлення</h2>
      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr style={{ background: "#ddd" }}>
            <th>ID</th>
            <th>Назва</th>
            <th>Опис</th>
            <th>Статус</th>
            <th>Клієнт</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.title}</td>
              <td>{o.description}</td>
              <td>{o.status?.name || o.status_id}</td>
              <td>{o.client?.org_name || o.client_id}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
