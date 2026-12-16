import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (
  req: NextRequest,
  { params }: { params: Promise<{ goalid: string }> },
) => {
  const { goalid } = await params;
  const body = await req.json();
  const createdSubGoal = await prisma.subGoal.create({
    data: {
      name: body.name,
      goalId: goalid,
    },
  });
  return NextResponse.json(createdSubGoal);
};
export const GET = async (
  req: NextRequest,
  { params }: { params: Promise<{ goalid: string }> },
) => {
  const { goalid } = await params;
  const subgoals = await prisma.subGoal.findMany({
    where: {
      goalId: goalid,
    },
  });
  return NextResponse.json(subgoals);
};
