import React, { useEffect, useState, useContext } from 'react'
import axios from 'axios'
import { LangContext } from '../LanguageProvider'

export default function Admin(){
  const { lang, t } = useContext(LangContext);
  const [users, setUsers] = useState([]);
  const storedCreds = localStorage.getItem('adminCreds') || '';
  const [auth, setAuth] = useState(storedCreds);

  useEffect(()=>{
    if(!auth) return;
    const token = 'Basic ' + btoa(auth);
    axios.get(`${import.meta.env.VITE_API_BASE || 'http://localhost:4000'}/api/admin/registrants`, { headers: { Authorization: token }})
      .then(r=> setUsers(r.data.users))
      .catch(e=> console.error(e));
  },[auth])

  const logout = ()=>{
    localStorage.removeItem('adminCreds');
    setAuth('');
    window.location.href = '/';
  }

  return (
    <div className="container p-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">{lang === 'ar' ? 'لوحة الأدمن' : 'Admin Dashboard'}</h1>
        {auth && <button onClick={logout} className="px-3 py-1 bg-red-500 text-white rounded">{t.logout}</button>}
      </div>

      <p className="mt-2">{lang === 'ar' ? `عدد المسجلين: ${users.length}` : `Total registrations: ${users.length}`}</p>
      <div className="mt-4 grid gap-3">
        {users.map(u=> (
          <div key={u._id} className="p-3 bg-white/5 rounded shadow">
            <div className="font-semibold">{u.fullName}</div>
            <div className="text-sm text-white/60">{u.email} • {u.phone}</div>
            <div className="text-xs text-white/50">{new Date(u.createdAt).toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
