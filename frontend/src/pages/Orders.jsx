import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../state/auth.jsx";
import { api } from "../api.js";
import OrdersFilter from "../components/OrdersFilter.jsx";
import OrderEditModal from "../components/OrderEditModal.jsx";

export default function Orders() {
  const { token, logout } = useAuth();
  const [rows, setRows] = useState([]);
  const [meta, setMeta] = useState({ current_page: 1, last_page: 1 });
  const [filters, setFilters] = useState({
    q: "", client_id: "", status_id: "", date_from: "", date_to: "", due_from: "", due_to: ""
  });
  const [page, setPage] = useState(1);

  // 🟢 стан для редагування
  const [editOpen, setEditOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  // 🟢 завантаження списку замовлень
  useEffect(() => {
    api(token)
      .get("/orders", { ...filters, page, per_page: 20 })
      .then((data) => {
        setRows(data.data || []);
        setMeta(data.meta || { current_page: 1, last_page: 1 });
      });
  }, [token, filters, page]);

  return (
    <div style={{ padding: 20, fontFamily: "system-ui" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Замовлення</h2>
        <button onClick={logout}>Вийти</button>
      </div>

      <OrdersFilter token={token} filters={filters} setFilters={setFilters} />

      <div style={{ overflowX: "auto" }}>
        <table width="100%" cellPadding="6" style={{ marginTop: 10, borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f2f2f2" }}>
              <th>№</th><th>Створено</th><th>Заказ на</th><th>Місто</th><th>Клієнт</th>
              <th>Продукт</th><th>Ціна</th><th>Баланс</th><th>Готовність</th><th>Статус</th>
              <th>Дії</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} style={{ borderTop: "1px solid #ddd" }}>
                <td>{r.number || r.id}</td>
                <td>{r.created_at?.split("T")[0]}</td>
                <td><Link to={`/orders/${r.id}`}>{r.title}</Link></td>
                <td>{r.delivery_city}</td>
                <td>{r.client?.contact_name}</td>
                <td>{r.product_name}</td>
                <td>{r.price_total}</td>
                <td>{r.balance}</td>
                <td>{r.due_date}</td>
                <td>{r.status?.name}</td>
                <td>
                  <button
                    onClick={() => {
                      setSelectedOrder(r);
                      setEditOpen(true);
                    }}
                  >
                    ✏️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: 10 }}>
        <button disabled={meta.current_page <= 1} onClick={() => setPage((p) => p - 1)}>Назад</button>
        <span style={{ margin: "0 10px" }}>стор. {meta.current_page} / {meta.last_page}</span>
        <button disabled={meta.current_page >= meta.last_page} onClick={() => setPage((p) => p + 1)}>Вперед</button>
      </div>

      {/* 🧾 Модалка редагування замовлення */}
      {editOpen && selectedOrder && (
        <OrderEditModal
          open={editOpen}
          onClose={() => setEditOpen(false)}
          order={selectedOrder}
          token={token}
          onSaved={(o) => {
            setEditOpen(false);
            setSelectedOrder(o);
            setRows((prev) => prev.map(r => r.id === o.id ? o : r));
          }}
        />
      )}
    </div>
  );
}
