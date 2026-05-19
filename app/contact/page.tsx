'use client';

import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import Image from 'next/image';
import ScrollReveal from '../components/ScrollReveal';

export default function ContactPage() {
  const [form, setForm] = useState({ nom: '', email: '', entreprise: '', service: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'contact',
        name: form.nom,
        email: form.email,
        entreprise: form.entreprise,
        service: form.service,
        message: form.message,
      }),
    })
      .then(res => res.ok ? setSent(true) : res.json().then(j => Promise.reject(j)))
      .catch(err => setError(err?.error || 'Erreur lors de l\'envoi'))
      .finally(() => setLoading(false));
  };

  return (
    <ScrollReveal>
      <div style={{ background: 'linear-gradient(180deg, #10474e 0%, #0d3a41 100%)' }}>
        <PageHeader
        label="Travaillons ensemble"
        title="Contact"
        subtitle="Partagez votre vision avec nous. Nous vous répondrons dans les plus brefs délais."
      />

      <section className="py-24 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-5 gap-16">
          {/* Left info panel */}
          <div className="lg:col-span-2">
            <div className="space-y-10">
              <div>
                <h3 className="text-xs tracking-[0.4em] uppercase text-white/30 mb-5">Coordonnées</h3>
                <div className="space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="relative w-8 h-8 flex-shrink-0 opacity-70">
                      <Image src="/Icon-Enveloppe-ContactWEB.webp" alt="Email" fill className="object-contain" />
                    </div>
                    <div>
                      <span className="text-xs text-white/30 block mb-0.5">Courriel</span>
                      <a href="mailto:info@vernaco.ca" className="text-white/75 hover:text-white transition-colors text-sm">
                        info@vernaco.ca
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div
                      className="w-8 h-8 flex-shrink-0 flex items-center justify-center text-sm"
                      style={{ color: '#c5a567' }}
                    >
                      ✆
                    </div>
                    <div>
                      <span className="text-xs text-white/30 block mb-0.5">Téléphone</span>
                      <a href="tel:+15141234567" className="text-white/75 hover:text-white transition-colors text-sm">
                        +1 (514) 123-4567
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="h-px"
                style={{ background: 'linear-gradient(90deg, rgba(197,165,103,0.3), transparent)' }}
              />

              <div>
                <h3 className="text-xs tracking-[0.4em] uppercase text-white/30 mb-5">Services</h3>
                <div className="space-y-3">
                  {[
                    { icon: '/Icon-plume-narrationWEB.webp', label: 'Narration & Conceptualisation' },
                    { icon: '/Icon-Compas-AuditWEB.webp', label: 'Graphisme & Conception' },
                    { icon: '/Icon-Balise-DevWEB.webp', label: 'Développement Web' },
                  ].map((s) => (
                    <div key={s.label} className="flex items-center gap-3">
                      <div className="relative w-6 h-6 flex-shrink-0 opacity-60">
                        <Image src={s.icon} alt={s.label} fill className="object-contain" />
                      </div>
                      <span className="text-white/50 text-sm">{s.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="h-px"
                style={{ background: 'linear-gradient(90deg, rgba(197,165,103,0.3), transparent)' }}
              />

              <div>
                <h3 className="text-xs tracking-[0.4em] uppercase text-white/30 mb-4">Réseaux sociaux</h3>
                <div className="flex gap-4">
                  {['LinkedIn', 'Instagram', 'Facebook'].map((s) => (
                    <a
                      key={s}
                      href="#"
                      className="text-xs tracking-widest uppercase text-white/40 hover:text-white/80 transition-colors duration-300"
                    >
                      {s}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {sent ? (
              <div
                className="flex flex-col items-center justify-center py-24 text-center"
                style={{ border: '1px solid rgba(197,165,103,0.2)' }}
              >
                <div className="text-5xl mb-6" style={{ color: '#e1bd7b' }}>✦</div>
                <h3 className="font-display text-3xl text-white mb-3">Message envoyé !</h3>
                <p className="text-white/50 text-sm max-w-sm">
                  Merci pour votre message. Notre équipe vous contactera dans les plus brefs délais.
                </p>
                <p className="text-xs uppercase tracking-[0.4em] text-white/40 mt-4">
                  Confirmation envoyée — nous reviendrons vers vous sous 24h.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs tracking-widest uppercase text-white/40 mb-2">Nom *</label>
                    <input
                      type="text"
                      value={form.nom}
                      onChange={e => setForm({ ...form, nom: e.target.value })}
                      className="vernaco-input w-full"
                      placeholder="Votre nom"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs tracking-widest uppercase text-white/40 mb-2">Courriel *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      className="vernaco-input w-full"
                      placeholder="votre@email.com"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-white/40 mb-2">Entreprise</label>
                  <input
                    type="text"
                    value={form.entreprise}
                    onChange={e => setForm({ ...form, entreprise: e.target.value })}
                    className="vernaco-input w-full"
                    placeholder="Nom de votre entreprise"
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-white/40 mb-2">Service souhaité</label>
                  <select
                    value={form.service}
                    onChange={e => setForm({ ...form, service: e.target.value })}
                    className="vernaco-input w-full"
                    style={{ cursor: 'pointer' }}
                  >
                    <option value="" style={{ background: '#10474e' }}>Choisir un service...</option>
                    <option value="narration" style={{ background: '#10474e' }}>Narration & Conceptualisation</option>
                    <option value="graphisme" style={{ background: '#10474e' }}>Graphisme & Conception Visuelle</option>
                    <option value="developpement" style={{ background: '#10474e' }}>Développement Web</option>
                    <option value="autre" style={{ background: '#10474e' }}>Autre / Plusieurs services</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-white/40 mb-2">Message *</label>
                  <textarea
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    className="vernaco-input w-full h-44 resize-none"
                    placeholder="Décrivez votre projet, vos besoins et vos objectifs..."
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 text-sm font-semibold tracking-widest uppercase transition-all duration-300 hover:opacity-85 flex items-center justify-center gap-3"
                  style={{ background: 'linear-gradient(135deg, #c5a567 0%, #e1bd7b 100%)', color: '#10474e' }}
                >
                  {loading ? 'Envoi…' : 'Envoyer le message'} <span>→</span>
                </button>
                {error && <p className="text-sm text-rose-light mt-2">{error}</p>}
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
    </ScrollReveal>
  );
}
