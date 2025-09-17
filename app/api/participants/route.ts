import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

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
    const { firstName, lastName, participation } = (await req.json()) as {
      firstName: string;
      lastName: string;
      participation: number | string;
    };

    if (!firstName || !lastName || !participation) {
      return NextResponse.json(
        {
          error: "All fields (firstName, lastName, participation) are required",
        },
        { status: 400 }
      );
    }

    const newParticipant = await prisma.participant.create({
      data: {
        firstName,
        lastName,
        participation: Number(participation),
      },
    });

    return NextResponse.json(newParticipant, { status: 201 });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    return NextResponse.json({ error: "Unknown error" }, { status: 400 });
  }
}
