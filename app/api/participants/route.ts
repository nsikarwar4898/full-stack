import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { participantSchema } from "@/app/lib/schemas/participantSchema";
import { withErrorHandler } from "@/app/lib/middleware/withErrorHandler";
import { STATUS_CODES } from "@/app/lib/constants/statusCodes";

const prisma = new PrismaClient();

export const GET = withErrorHandler(async () => {
  const participants = await prisma.participant.findMany();
  return NextResponse.json(participants, { status: STATUS_CODES.OK });
});

export const POST = withErrorHandler(async (req: Request) => {
  const data = await req.json();

  const validatedData = await participantSchema.validate(data, {
    abortEarly: false,
  });

  const newParticipant = await prisma.participant.create({
    data: validatedData,
  });

  return NextResponse.json(newParticipant, { status: STATUS_CODES.CREATED });
});
