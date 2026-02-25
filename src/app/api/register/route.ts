import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const { email, password, fullName, phone, companyName, companyType } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    let companyId: string | undefined;
    if (companyName && companyType) {
      const company = await prisma.company.create({
        data: { name: companyName, companyType },
      });
      companyId = company.id;
    }

    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        fullName: fullName || null,
        phone: phone || null,
        companyId: companyId || null,
        emailVerified: new Date(),
      },
    });

    return NextResponse.json({ id: user.id, email: user.email }, { status: 201 });
  } catch (error: any) {
    console.error("Registration error:", error);
    const message = error?.message || "Registration failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
