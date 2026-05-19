'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function ContactSection() {
  const [form, setForm] = useState({ nom: '', email: '', message: '' });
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
      body: JSON.stringify({ type: 'contact', name: form.nom, email: form.email, message: form.message }),
    })
      .then(res => res.ok ? setSent(true) : res.json().then(j => Promise.reject(j)))
      .catch(err => setError(err?.error || 'Erreur lors de l\'envoi'))
      .finally(() => setLoading(false));
  };

  return (
    <section
      className="py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0d3a41 0%, #10474e 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Left */}
          <div>
            <span className="text-xs tracking-[0.4em] uppercase text-white/40 block mb-4">Travaillons ensemble</span>
            <h2
              className="font-display text-4xl lg:text-6xl font-light leading-none mb-8"
              style={{
                background: 'linear-gradient(135deg, #c5a567 0%, #e1bd7b 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Contactez-<br />nous
            </h2>
            <p className="text-white/60 text-base leading-relaxed font-light mb-10 max-w-sm">
              Prêt à transformer votre entreprise ? Parlons de votre projet et découvrons comment Vernaco peut vous aider.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="relative w-8 h-8 flex-shrink-0 opacity-70">
                  <Image src="/Icon-Enveloppe-ContactWEB.webp" alt="Email" fill className="object-contain" />
                </div>
                <a href="mailto:info@vernaco.ca" className="text-white/60 hover:text-white transition-colors text-sm tracking-wide">
                  info@vernaco.ca
                </a>
              </div>
              <div className="flex items-center gap-4">
                <div
                  className="w-8 h-8 flex-shrink-0 flex items-center justify-center text-xs font-bold"
                  style={{ color: '#c5a567' }}
                >
                  ✆
                </div>
                <a href="tel:+15141234567" className="text-white/60 hover:text-white transition-colors text-sm tracking-wide">
                  +1 (514) 123-4567
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div>
            {sent ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div
                  className="text-4xl mb-4"
                  style={{ color: '#e1bd7b' }}
                >
                  ✦
                </div>
                <h3 className="font-display text-2xl text-white mb-2">Message envoyé</h3>
                <p className="text-white/50 text-sm">Merci, votre message a bien été transmis.</p>
                <p className="text-xs uppercase tracking-[0.4em] text-white/40 mt-3">
                  Nous reviendrons vers vous sous 24h.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs tracking-widest uppercase text-white/40 mb-2">Nom</label>
                  <input
                    type="text"
                    value={form.nom}
                    onChange={e => setForm({ ...form, nom: e.target.value })}
                    className="vernaco-input w-full"
                    placeholder="Votre nom complet"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-white/40 mb-2">Courriel</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    className="vernaco-input w-full"
                    placeholder="votre@email.com"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-widest uppercase text-white/40 mb-2">Message</label>
                  <textarea
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    className="vernaco-input w-full h-40 resize-none"
                    placeholder="Décrivez votre projet..."
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 text-sm font-semibold tracking-widest uppercase transition-opacity hover:opacity-80"
                  style={{ background: 'linear-gradient(135deg, #c5a567 0%, #e1bd7b 100%)', color: '#10474e' }}
                >
                  {loading ? 'Envoi…' : 'Envoyer le message →'}
                </button>
                {error && <p className="text-xs text-rose-light mt-2">{error}</p>}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
