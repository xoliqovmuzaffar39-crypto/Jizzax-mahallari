import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { mahallaId, fullName, phone, message } = body;

    if (!mahallaId || !fullName || !phone || !message) {
      return NextResponse.json({ error: "Barcha maydonlar to'ldirilishi shart" }, { status: 400 });
    }

    const newMurojaat = await prisma.murojaat.create({
      data: {
        mahallaId: parseInt(mahallaId, 10),
        fullName,
        phone,
        message,
        status: "NEW",
      },
    });

    return NextResponse.json(newMurojaat, { status: 201 });
  } catch (error) {
    console.error("Murojaat API Error:", error);
    return NextResponse.json({ error: "Ichki server xatosi" }, { status: 500 });
  }
}
