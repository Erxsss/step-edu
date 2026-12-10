import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) => {
  const { id } = await params;
  const body = await req.json();
  
  const createdUser = await prisma.user.create({
    data: {
      email: body.email,
      displayName: body.displayName,
      id: body.id,
    },
  });
  return NextResponse.json(createdUser);
};
export const GET = async (
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) => {
  const { id } = await params;
  const user = await prisma.user.findUnique({
    where: { id },
  });
  return NextResponse.json(user);
};
