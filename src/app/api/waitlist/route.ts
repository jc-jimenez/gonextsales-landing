import { NextRequest, NextResponse } from "next/server";

// Temporal: guarda en memoria (en producción conectar Supabase o Resend)
const waitlistStore: { name: string; email: string; createdAt: string }[] = [];

export async function POST(req: NextRequest) {
  try {
    const { name, email } = await req.json();

    if (!name || !email) {
      return NextResponse.json({ error: "Nombre y email son requeridos." }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Email inválido." }, { status: 400 });
    }

    // Verificar duplicado
    const exists = waitlistStore.find((e) => e.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return NextResponse.json({
        message: "Ya estás en la lista. Te avisamos cuando abramos. 🎉",
      });
    }

    // Guardar
    waitlistStore.push({ name, email, createdAt: new Date().toISOString() });

    console.log(`[Waitlist] ${name} <${email}> — Total: ${waitlistStore.length}`);

    // TODO: Cuando tengas RESEND_API_KEY en .env, descomentar:
    // const { Resend } = await import("resend");
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: "GoNextSales OS <hola@gonextsales.com>",
    //   to: email,
    //   subject: "¡Ya estás en la lista de espera de GoNextSales OS!",
    //   html: `<h1>Hola ${name},</h1><p>Gracias por unirte. Te avisamos pronto.</p>`,
    // });

    return NextResponse.json({
      message: `¡Listo, ${name}! Eres el #${waitlistStore.length} en la lista. Te avisamos cuando abramos. 🚀`,
    });
  } catch (error) {
    console.error("[Waitlist Error]", error);
    return NextResponse.json({ error: "Error del servidor. Intenta de nuevo." }, { status: 500 });
  }
}

export async function GET() {
  // Solo para desarrollo — remover en producción
  return NextResponse.json({ count: waitlistStore.length, entries: waitlistStore });
}
