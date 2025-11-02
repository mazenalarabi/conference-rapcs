import React from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Speakers from '../components/Speakers'
import RegistrationForm from '../components/RegistrationForm'

export default function Home(){
  return (
    <div>
      <Header />
      <main className="container p-4">
        <Hero />
        <section className="mt-8">
          <h2 className="section-title">About / عن المؤتمر</h2>
          <p className="text-white/70">A professional and cultural event bringing together experts in pharmacy and medical history.</p>
        </section>

        <Speakers />

        <section id="registration" className="mt-8">
          <h2 className="section-title">Registration / التسجيل</h2>
          <RegistrationForm />
        </section>
      </main>
    </div>
  )
}
