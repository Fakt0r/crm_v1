import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../state/auth.jsx'
import { api } from '../api.js'

export default function Login(){
  const nav = useNavigate()
  const { login } = useAuth()
  const [email,setEmail]=useState('admin@example.com')
  const [password,setPassword]=useState('admin123')
  const [err,setErr]=useState('')

  const submit = async (e)=>{
    e.preventDefault()
    try {
      const res = await api().post("/auth/login", { email, password })
      if (res.token) {
        localStorage.setItem("token", res.token)
        await login(email,password)
        nav('/')
      } else {
        setErr("Невірний логін або пароль")
      }
    } catch(e){
      setErr(e.message || "Помилка входу")
    }
  }

  return <div style={{maxWidth:400, margin:'80px auto', fontFamily:'system-ui'}}>
    <h2>Вхід</h2>
    {err && <div style={{color:'crimson'}}>{err}</div>}
    <form onSubmit={submit}>
      <label>Email<br/>
        <input value={email} onChange={e=>setEmail(e.target.value)} />
      </label><br/>
      <label>Пароль<br/>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      </label><br/>
      <button type="submit">Увійти</button>
    </form>
  </div>
}
