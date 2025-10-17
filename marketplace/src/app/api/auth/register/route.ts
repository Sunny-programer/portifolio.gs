import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword, createSession, setSessionCookie } from "@/lib/auth";
import { registerSchema } from "@/lib/validators";

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = registerSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const { name, email, password, role, businessName } = parsed.data;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({ error: "Email already in use" }, { status: 409 });
    }

    const passwordHash = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        role: role === "FARMER" ? "FARMER" : "BUYER",
        farmerProfile:
          role === "FARMER"
            ? {
                create: {
                  businessName: businessName as string,
                  isActive: true,
                },
              }
            : undefined,
      },
    });

    const { id: sessionId, expiresAt } = await createSession(user.id);
    const res = NextResponse.json({ id: user.id, name: user.name, role: user.role });
    setSessionCookie(res, sessionId, expiresAt);
    return res;
  } catch (e) {
    return NextResponse.json({ error: "Unexpected error" }, { status: 500 });
  }
}
