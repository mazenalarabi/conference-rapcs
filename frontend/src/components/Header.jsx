import React, { useContext } from 'react'
import { LangContext } from '../LanguageProvider'

export default function Header(){
  const { lang, setLang, t } = useContext(LangContext);

  const adminLogin = () => {
    const creds = window.prompt('Enter admin username:password (e.g. admin:pharma2025)');
    if(!creds) return;
    localStorage.setItem('adminCreds', creds);
    alert('Admin credentials saved locally. Open /admin to access the dashboard.');
  }

  return (
    <header className="bg-transparent py-4">
      <div className="container flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="logo" className="w-12 h-12 rounded-md"/>
          <div>
            <div className="text-lg font-bold">{t.conference_name}</div>
            <div className="text-sm text-white/60">Rafha</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={()=> setLang(lang === 'ar' ? 'en' : 'ar')} className="px-3 py-1 rounded bg-white/10">{lang === 'ar' ? 'EN' : 'AR'}</button>
          <button onClick={adminLogin} className="px-3 py-1 rounded bg-white/10 text-sm">{t.admin_login}</button>
        </div>
      </div>
    </header>
  )
}
