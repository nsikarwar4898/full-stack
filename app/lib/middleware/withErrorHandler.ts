import { NextResponse } from "next/server";
import { STATUS_CODES } from "../constants/statusCodes";
import * as yup from "yup";

type Handler = (req: Request) => Promise<NextResponse>;

export function withErrorHandler(handler: Handler): Handler {
  return async function (req: Request) {
    try {
      return await handler(req);
    } catch (error: unknown) {
      if (error instanceof yup.ValidationError) {
        const errors = error.inner.map((err) => ({
          path: err.path,
          message: err.message,
        }));
        return NextResponse.json(
          { errors },
          { status: STATUS_CODES.BAD_REQUEST }
        );
      }

      if (error instanceof Error) {
        return NextResponse.json(
          { error: error.message },
          { status: STATUS_CODES.BAD_REQUEST }
        );
      }

      return NextResponse.json(
        { error: "Unknown error" },
        { status: STATUS_CODES.BAD_REQUEST }
      );
    }
  };
}
