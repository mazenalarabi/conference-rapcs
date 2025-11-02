import React, { useContext } from 'react'
import { LangContext } from '../LanguageProvider'

export default function Hero(){
  const { lang, t } = useContext(LangContext);
  const confDate = process.env.VITE_CONF_DATE || '2025-11-20T08:00:00Z';
  const diff = Math.max(new Date(confDate) - new Date(), 0);
  const days = Math.floor(diff / (1000*60*60*24));
  const hrs = Math.floor(diff / (1000*60*60)) % 24;
  const mins = Math.floor(diff / (1000*60)) % 60;
  const secs = Math.floor(diff / 1000) % 60;

  return (
    <section className="hero">
      <div className="container">
        <h1>{t.conference_name}</h1>
        <p className="mt-3">{lang === 'ar' ? 'الملتقى العلمي في الرعاية الصيدلانية المتقدمة — رفحاء' : 'Rafha Advanced Pharmaceutical Care Symposium (RAPCS)'}</p>

        <div className="mt-6 inline-flex items-center gap-4">
          <div className="p-4 bg-white/6 rounded-lg text-center">
            <div className="text-xs opacity-80">{lang === 'ar' ? 'الوقت المتبقي' : 'Time left'}</div>
            <div className="mt-1 font-semibold text-2xl">{days} {lang === 'ar' ? 'يوم' : 'days'} {String(hrs).padStart(2,'0')}:{String(mins).padStart(2,'0')}:{String(secs).padStart(2,'0')}</div>
          </div>

          <a href="#registration" className="btn-gold">{lang === 'ar' ? 'سجّل الآن' : 'Register Now'}</a>
          <a href="/schedule.pdf" download className="px-4 py-2 border rounded-md border-white/10">{lang === 'ar' ? 'تحميل البرنامج' : 'Download Program'}</a>
        </div>
      </div>
    </section>
  )
}
