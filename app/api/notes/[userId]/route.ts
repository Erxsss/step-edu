import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (
  req: NextRequest,
  { params }: { params: Promise<{ userId: string }> },
) => {
  const { userId } = await params;
  const body = await req.json();
  const createdNote = await prisma.notes.create({
    data: {
      note: body.note,
      userId,
    },
  });
  return NextResponse.json(createdNote);
};
export const GET = async (
  req: NextRequest,
  { params }: { params: Promise<{ userId: string }> },
) => {
  const { userId } = await params;
  const allNotes = await prisma.notes.findMany({
    where: {
      userId,
    },
  });
  return NextResponse.json(allNotes);
};
