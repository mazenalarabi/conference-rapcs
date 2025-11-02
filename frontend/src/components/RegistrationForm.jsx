import React, { useState, useContext } from 'react'
import axios from 'axios'
import { LangContext } from '../LanguageProvider'

export default function RegistrationForm(){
  const { lang, t } = useContext(LangContext);
  const [form, setForm] = useState({ fullName:'', email:'', phone:'', organization:'', wantsCertificate:false });
  const [status, setStatus] = useState(null);

  const submit = async (e)=>{
    e.preventDefault();
    setStatus('loading');
    try{
      const apiBase = import.meta.env.VITE_API_BASE || '';
      if(apiBase){
        await axios.post(`${apiBase}/api/registration`, form);
      } else {
        // replace 'your-form-id' with your Formspree id if using Formspree
        await axios.post('https://formspree.io/f/your-form-id', form);
      }
      setStatus('success');
    }catch(err){
      console.error(err);
      setStatus('error');
    }
  }

  return (
    <form onSubmit={submit} className="bg-white/5 p-4 rounded shadow max-w-xl">
      <label className="block">{lang === 'ar' ? 'الاسم الكامل' : 'Full name'}<input required value={form.fullName} onChange={e=>setForm({...form, fullName:e.target.value})} className="w-full p-2 border rounded mt-1 bg-white/5"/></label>
      <label className="block mt-3">{lang === 'ar' ? 'البريد الإلكتروني' : 'Email'}<input required value={form.email} onChange={e=>setForm({...form, email:e.target.value})} className="w-full p-2 border rounded mt-1 bg-white/5"/></label>
      <label className="block mt-3">{lang === 'ar' ? 'رقم الجوال' : 'Phone'}<input value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} className="w-full p-2 border rounded mt-1 bg-white/5"/></label>
      <label className="block mt-3">{lang === 'ar' ? 'جهة العمل' : 'Organization'}<input value={form.organization} onChange={e=>setForm({...form, organization:e.target.value})} className="w-full p-2 border rounded mt-1 bg-white/5"/></label>
      <label className="flex items-center mt-3"><input type="checkbox" checked={form.wantsCertificate} onChange={e=>setForm({...form, wantsCertificate:e.target.checked})} /> <span className="mr-2">{lang === 'ar' ? 'أريد شهادة حضور' : 'I want a certificate'}</span></label>
      <button type="submit" className="mt-4 px-4 py-2 bg-teal-500 text-white rounded">{t.register_btn}</button>
      {status === 'success' && <p className="mt-2 text-green-400">{lang === 'ar' ? 'تم التسجيل — تحقق من بريدك.' : 'Registered — check your email.'}</p>}
      {status === 'error' && <p className="mt-2 text-red-400">{lang === 'ar' ? 'حدث خطأ حاول لاحقاً.' : 'An error occurred, try later.'}</p>}
    </form>
}
