import { NextFunction, Request, Response } from "express";
import AppError from "../utils/AppError";

const globalErrorHnadler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  let statuscode = 500;
  let message = "Internal server error";
  let errors = [];

  if (error instanceof AppError) {
    statuscode = error.statusCode;
    message = error.message;
    errors = error.errors;
  } else {
    statuscode = error.statusCode ?? 500;
    message = error.message ?? "Internal server error";
    errors = error.errors ?? [];
  }

  res.status(statuscode).send({
    success: false,
    message: message,
    ...(errors.length > 0 && { errors }),
  });
};

export default globalErrorHnadler;
