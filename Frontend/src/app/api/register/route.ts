import bcrypt from "bcrypt";
import { NextResponse } from "next/server";
import { prisma } from "@/utils/prismaDB";

export async function POST(request: any) {
  const body = await request.json();
  const { 
    name, 
    email, 
    password, 
    company, 
    phone, 
    role, 
    projectType, 
    budget, 
    timeline 
  } = body;

  if (!name || !email || !password) {
    return NextResponse.json("Missing Fields", { status: 400 });
  }

  const exist = await prisma.user.findUnique({
    where: {
      email: email.toLowerCase(),
    },
  });

  if (exist) {
    return NextResponse.json("User already exists!", { status: 500 });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await prisma.user.create({
    data: {
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      // Bitika Business Fields
      company: company || null,
      phone: phone || null,
      role: role || 'client',
      projectType: projectType || null,
      budget: budget || null,
      timeline: timeline || null,
    },
  });

  return NextResponse.json("User created successfully!", { status: 200 });
}
