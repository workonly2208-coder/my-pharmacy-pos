import { NextResponse } from "next/server";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/auth";

const schema = z.object({
  email: z.string().email().max(254),
  password: z.string().min(1).max(128)
});

export async function POST(request: Request) {
  try {
    const body = schema.safeParse(await request.json());
    if (!body.success) return NextResponse.json({ error: "Enter a valid email and password." }, { status: 400 });

    const user = await prisma.user.findUnique({
      where: { email: body.data.email.toLowerCase() },
      include: { roles: { include: { role: true } } }
    });

    if (!user || user.status !== "ACTIVE" || !(await bcrypt.compare(body.data.password, user.passwordHash))) {
      return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
    }

    const role = user.roles[0]?.role.name ?? "Staff";
    await createSession({ id: user.id, name: user.name, email: user.email, role });
    await prisma.auditLog.create({
      data: { userId: user.id, action: "LOGIN", entityType: "User", entityId: user.id }
    });

    return NextResponse.json({ user: { name: user.name, email: user.email, role } });
  } catch {
    return NextResponse.json({ error: "Sign-in is temporarily unavailable. Check database configuration." }, { status: 503 });
  }
}