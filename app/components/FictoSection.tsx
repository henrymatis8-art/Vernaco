'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function FictoSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setError(null);
    setLoading(true);
    fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'subscribe', email }),
    })
      .then(res => res.ok ? setSubmitted(true) : res.json().then(j => Promise.reject(j)))
      .catch(err => setError(err?.error || 'Erreur'))
      .finally(() => {
        setLoading(false);
        setEmail('');
      });
  };

  return (
    <section className="relative" style={{ minHeight: '500px' }}>
      {/* Fixed/sticky full-width banner image */}
      <div className="relative w-full" style={{ height: '500px' }}>
        <Image
          src="/BANNER-FICTO-VERNACO.jpg"
          alt="Ficto — Projet à venir"
          fill
          className="object-cover object-center"
        />
        {/* Dark overlay for readability */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, rgba(16,71,78,0.65) 0%, rgba(10,30,35,0.55) 100%)' }}
        />
        {/* Centered label */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <span className="text-xs tracking-[0.4em] uppercase text-white/50 block mb-3">Projet à venir</span>
            <h2
              className="font-display text-5xl lg:text-7xl font-light"
              style={{
                background: 'linear-gradient(135deg, #c5a567 0%, #e1bd7b 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Ficto
            </h2>
          </div>
        </div>
      </div>

      {/* Email subscribe strip below the banner */}
      <div
        className="py-12 px-6"
        style={{ background: 'linear-gradient(135deg, #0a2e33 0%, #10474e 100%)', borderTop: '1px solid rgba(197,165,103,0.2)' }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-white/60 text-sm tracking-widest uppercase mb-2">Restez au courant</p>
          <p className="text-white/40 text-sm font-light mb-8">
            Soyez le premier informé du lancement de Ficto.
          </p>
          {submitted ? (
            <>
              <p className="text-sm tracking-widest" style={{ color: '#e1bd7b' }}>
                ✦ Merci — vous serez informé au lancement !
              </p>
              <p className="text-xs uppercase tracking-[0.4em] text-white/40 mt-3">
                Vous recevrez une notification dès que Ficto est disponible.
              </p>
            </>
          ) : (
            <>
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-0 max-w-lg mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Votre adresse courriel"
                  className="vernaco-input flex-1 text-sm"
                  required
                />
                <button
                  type="submit"
                  className="px-8 py-3 text-sm font-semibold tracking-widest uppercase transition-opacity hover:opacity-80"
                  style={{ background: 'linear-gradient(135deg, #c5a567 0%, #e1bd7b 100%)', color: '#10474e' }}
                >
                  {loading ? 'Envoi…' : "S'inscrire"}
                </button>
              </form>
              {error && <p className="text-xs text-rose-light mt-4">{error}</p>}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
