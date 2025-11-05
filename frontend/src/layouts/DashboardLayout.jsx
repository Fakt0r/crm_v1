import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";

export default function DashboardLayout() {
  const { pathname } = useLocation();
  const links = [
    { to: "/orders", label: "📦 Замовлення" },
    { to: "/clients", label: "👥 Клієнти" },
    { to: "/files", label: "📁 Файли" },
    { to: "/messages", label: "💬 Повідомлення" },
    { to: "/analytics", label: "📊 Аналітика" },
    { to: "/settings", label: "⚙️ Налаштування" },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "system-ui" }}>
      <aside style={{
        width: 220, background: "#202225", color: "#fff", padding: 15
      }}>
        <h2 style={{ fontSize: 18, marginBottom: 20 }}>SKY CRM</h2>
        {links.map(l => (
          <div key={l.to} style={{
            margin: "6px 0", padding: "8px 10px",
            borderRadius: 6,
            background: pathname.startsWith(l.to) ? "#5865F2" : "transparent"
          }}>
            <Link to={l.to} style={{ color: "#fff", textDecoration: "none" }}>{l.label}</Link>
          </div>
        ))}
      </aside>

      <main style={{ flex: 1, background: "#f9f9f9", padding: 20 }}>
        <Outlet />
      </main>
    </div>
  );
}
