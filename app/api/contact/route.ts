import { NextResponse } from 'next/server';
// We'll call Resend's HTTP API directly to avoid adding an SDK dependency.
const RESEND_ENDPOINT = 'https://api.resend.com/emails';

function buildHtml(payload: any) {
  if (payload.type === 'subscribe') {
    return `<p>Nouvelle inscription à la liste de diffusion :</p>
      <ul>
        <li><strong>Courriel:</strong> ${payload.email}</li>
      </ul>`;
  }

  return `<p>Vous avez reçu un nouveau message depuis le formulaire de contact :</p>
    <ul>
      <li><strong>Nom:</strong> ${payload.name || ''}</li>
      <li><strong>Courriel:</strong> ${payload.email || ''}</li>
      <li><strong>Entreprise:</strong> ${payload.entreprise || ''}</li>
      <li><strong>Service:</strong> ${payload.service || ''}</li>
    </ul>
    <p><strong>Message:</strong></p>
    <p>${(payload.message || '').replace(/\n/g, '<br/>')}</p>`;
}

export async function POST(req: Request) {
  try {
    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json({ error: 'RESEND_API_KEY not configured' }, { status: 500 });
    }

    const payload = await req.json();

    const from = process.env.RESEND_FROM_EMAIL || 'info@vernaco.ca';
    const to = process.env.RESEND_TO_EMAIL || 'info@vernaco.ca';

    const subject = payload.type === 'subscribe'
      ? `Nouvelle inscription — ${payload.email}`
      : `Nouveau message de ${payload.name || payload.email}`;

    const html = buildHtml(payload);

    await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      },
      body: JSON.stringify({ from, to, subject, html }),
    });

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json({ error: String(err?.message || err) }, { status: 500 });
  }
}
