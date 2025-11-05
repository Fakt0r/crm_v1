import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../api.js';
import { useAuth } from '../state/auth.jsx';
import OrderEditModal from '../components/OrderEditModal.jsx';

export default function OrderView() {
  const { id } = useParams();
  const { token } = useAuth();
  const [order, setOrder] = useState(null);
  const [status, setStatus] = useState('');
  const [editOpen, setEditOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api(token)
      .get(`/orders/${id}`)
      .then((d) => {
        setOrder(d);
        setStatus(d.status?.code || '');
      });
  }, [id, token]);

  const save = async () => {
    setSaving(true);
    try {
      await api(token).put(`/orders/${id}`, {
        title: order.title,
        description: order.description,
        number: order.number,
      });
    } finally {
      setSaving(false);
    }
  };

  const changeStatus = async () => {
    if (!status) return;
    await api(token).put(`/orders/${id}`, { status_id: status });
    const fresh = await api(token).get(`/orders/${id}`);
    setOrder(fresh);
  };

  if (!order) return <div style={{ padding: 20 }}>Завантаження…</div>;

  return (
    <div style={{ padding: 20, fontFamily: 'system-ui' }}>
      <p><Link to="/">← Назад</Link></p>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h2>Замовлення #{order.id}</h2>
        <button
          onClick={() => setEditOpen(true)}
          style={{
            marginLeft: 10,
            padding: '6px 10px',
            borderRadius: 8,
            background: '#2563eb',
            color: '#fff',
            border: 'none',
          }}
        >
          ✏️ Редагувати
        </button>
      </div>

      <div>
        <label>Номер<br />
          <input
            value={order.number || ''}
            onChange={e => setOrder({ ...order, number: e.target.value })}
          />
        </label>
      </div>

      <div>
        <label>Назва<br />
          <input
            value={order.title || ''}
            onChange={e => setOrder({ ...order, title: e.target.value })}
          />
        </label>
      </div>

      <div>
        <label>Опис<br />
          <textarea
            value={order.description || ''}
            onChange={e => setOrder({ ...order, description: e.target.value })}
          />
        </label>
      </div>

      <button onClick={save} disabled={saving}>
        {saving ? 'Збереження…' : 'Зберегти'}
      </button>

      <h3>Статус</h3>
      <div>Поточний: {order.status?.name || order.status?.code || '—'}</div>
      <input
        placeholder="код або ID (наприклад NEW_ORDER)"
        value={status}
        onChange={e => setStatus(e.target.value)}
      />
      <button onClick={changeStatus}>Оновити статус</button>

      <OrderEditModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        order={order}
        token={token}
        onSaved={(o) => setOrder(o)}
      />
    </div>
  );
}