import DashboardLayout from "./layouts/DashboardLayout.jsx";
import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Orders from './pages/Orders.jsx'
import AddOrder from "./pages/AddOrder";
import OrderView from './pages/OrderView.jsx'
import Clients from './pages/Clients.jsx'
import { AuthProvider, useAuth } from './state/auth.jsx'

function PrivateRoute({ children }) {
  const { token } = useAuth()
  return token ? children : <Navigate to="/login" replace />
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          {/* Усе що нижче — всередині DashboardLayout */}
          <Route path="/" element={<PrivateRoute><DashboardLayout /></PrivateRoute>}>
            <Route index element={<Orders />} />
            <Route path="orders" element={<Orders />} />
            <Route path="orders/:id" element={<OrderView />} />
            <Route path="orders/new" element={<AddOrder />} />
            <Route path="clients" element={<Clients />} />
          </Route>

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

createRoot(document.getElementById('root')).render(<App />)
