import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";

export const POST = async (
  req: NextRequest,
  { params }: { params: Promise<{ userId: string }> },
) => {
  const { userId } = await params;
  const body = await req.json();
  const createNote = await prisma.notes.create({
    data: {
      name: body.name,
    },
  });
};
export const GET = (
  req: NextRequest,
  { params }: { params: Promise<{ userId: string }> },
) => {};
