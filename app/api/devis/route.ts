// app/api/devis/route.ts
// Réception d'une demande de devis Klein (démo).
// En production : envoi email via SMTP + persistance DB optionnelle.

import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    // Honeypot minimal
    if (typeof body?.honeypot === "string" && body.honeypot.length > 0) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }
    // Pas de persistance en démo — on logge seulement
    // eslint-disable-next-line no-console
    console.info("[Vitrerie Klein] Demande de devis reçue :", {
      type: body?.type,
      commune: body?.commune,
      urgence: body?.urgence,
      email: body?.email,
    });
    return NextResponse.json({ ok: true, receivedAt: new Date().toISOString() }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
  }
}
