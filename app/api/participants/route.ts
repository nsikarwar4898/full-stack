import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import * as yup from "yup";
import { participantSchema } from "@/app/lib/schemas/participantSchema";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const participants = await prisma.participant.findMany();
    return NextResponse.json(participants, { status: 200 });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    return NextResponse.json({ error: "Unknown error" }, { status: 400 });
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const validatedData = await participantSchema.validate(data, {
      abortEarly: false,
    });

    const newParticipant = await prisma.participant.create({
      data: validatedData,
    });

    return NextResponse.json(newParticipant, { status: 201 });
  } catch (error: unknown) {
    if (error instanceof yup.ValidationError) {
      const errors = error.inner.map((err) => ({
        path: err.path,
        message: err.message,
      }));
      return NextResponse.json({ errors }, { status: 400 });
    }

    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ error: "Unknown error" }, { status: 400 });
  }
}
