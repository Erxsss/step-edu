import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (
  req: NextRequest,
  { params }: { params: Promise<{ userId: string }> },
) => {
  const { userId } = await params;
  const body = await req.json();
  const createdGoal = await prisma.goal.create({
    data: {
      name: body.name,
      timeline: body.timeline,
      description: body.description,
      userId,
    },
  });
  return NextResponse.json(createdGoal);
};
export const GET = async (
  _req: NextRequest,
  { params }: { params: Promise<{ userId: string }> },
) => {
  const { userId } = await params;
  const goals = await prisma.goal.findMany({
    where: {
      userId,
    },
  });
  return NextResponse.json(goals);
};
