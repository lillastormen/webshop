import type { Response } from "express";

function getDatabaseErrorCode(error: unknown): string | undefined {
  if (typeof error !== "object" || error === null) {
    return undefined;
  }

  if ("code" in error && typeof error.code === "string") {
    return error.code;
  }

  if ("cause" in error) {
    return getDatabaseErrorCode(error.cause);
  }

  return undefined;
}

export function handleDatabaseError(
  error: unknown,
  res: Response,
  errorCode: string,
  statusCode: number,
  message: string,
): boolean {
  if (getDatabaseErrorCode(error) === errorCode) {
    res.status(statusCode).json({
      error: message,
    });

    return true;
  }

  return false;
}
