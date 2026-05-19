# Vernaco — Site Web

Site web corporatif Vernaco développé avec Next.js 16, TypeScript et Tailwind CSS v4.

## Démarrage rapide

```bash
npm install
npm run dev
```

Ouvre http://localhost:3000 dans ton navigateur.

## IMPORTANT — Ajouter les images

Copie tous tes fichiers .webp et .jpg dans le dossier /public/ :

- LOGO-Vernaco-OrWEB.webp (logo navbar)
- ICON-LOGO-Vernaco-PLEIN-OR_VERTWEB.webp (icône hero)
- OPAQ-RS-Structure-ConstructionWEB.webp (fond bannière)
- BANNER-FICTO-VERNACO__1_.jpg (section Ficto)
- Icon-plume-narrationWEB.webp
- Icon-Compas-AuditWEB.webp
- Icon-Balise-DevWEB.webp
- Icon-cible-objectifWEB.webp
- Icon-Enveloppe-ContactWEB.webp
- Icon-astrolabe-strategieWEB.webp
- (et tous les autres icônes)

## Email / Resend setup

This project uses Resend to send emails from the contact forms. To enable it locally:

1. Copy `.env.example` to `.env.local` and set your Resend API key and the sender/recipient emails:

```
RESEND_API_KEY=your_resend_api_key_here
RESEND_FROM_EMAIL=info@vernaco.ca
RESEND_TO_EMAIL=info@vernaco.ca
```

2. Install dependencies and build/run:

```
npm install
npm run dev
```

3. Forms on the site will POST to `/api/contact` and send emails via Resend.

## Pages

/ — Accueil
/services — Services
/services/narration
/services/graphisme
/services/developpement
/etudes-de-cas
/projets
/contact

## Stack
Next.js 16, TypeScript, Tailwind CSS v4
