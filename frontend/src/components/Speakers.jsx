import React, { useContext } from 'react'
import { LangContext } from '../LanguageProvider'

// 🔹 Edit speakersData below to change speakers. Place images in public/speakers/ and reference by filename.
const speakersData = [
  {
    name_en: "Dr. Ahmed Al-Qahtani",
    name_ar: "د. أحمد القحطاني",
    title_en: "Professor of Clinical Pharmacy",
    title_ar: "أستاذ الصيدلة الإكلينيكية",
    bio_en: "Expert in pharmaceutical history and clinical practice.",
    bio_ar: "خبير في تاريخ الصيدلة والممارسة الإكلينيكية.",
    img: "/speakers/ahmed.jpg"
  },
  {
    name_en: "Dr. Sarah Mohammed",
    name_ar: "د. سارة محمد",
    title_en: "Medical Historian",
    title_ar: "باحثة صيدلانية",
    bio_en: "Researcher focusing on historical pharmacology.",
    bio_ar: "باحثة تركز على الصيدلة التاريخية.",
    img: "/speakers/sarah.jpg"
  },
  {
    name_en: "Dr. Abdullah Al-Fahad",
    name_ar: "د. عبدالله الفهد",
    title_en: "Pharmaceutical Researcher",
    title_ar: "باحث صيدلاني",
    bio_en: "Researcher in pharmacology and public health.",
    bio_ar: "باحث في الصيدلة والصحة العامة.",
    img: "/speakers/abdullah.jpg"
  }
]

export default function Speakers(){
  const { lang, t } = useContext(LangContext);

  return (
    <section className="mt-8">
      <h3 className="section-title">{t.speakers_title}</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {speakersData.map((s,i)=>(
          <div key={i} className="speaker-card p-4">
            <img src={s.img} alt={lang === 'ar' ? s.name_ar : s.name_en} className="w-full h-48 object-cover rounded-md"/>
            <div className="mt-3 font-bold">{lang === 'ar' ? s.name_ar : s.name_en}</div>
            <div className="text-sm text-white/70">{lang === 'ar' ? s.title_ar : s.title_en}</div>
            <p className="mt-2 text-sm">{lang === 'ar' ? s.bio_ar : s.bio_en}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
