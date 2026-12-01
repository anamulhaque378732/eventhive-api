import { NextFunction, Request, Response } from "express";

const globalErrorHnadler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  let statuscode = error.statusCode ?? 500;

  let message = error.message ?? "Internal server error";
  let errors = error.errors ?? [];

  res.status(statuscode).send({
    success: false,
    message: message,
    ...(errors.length > 0 && { errors }),
  });
};

export default globalErrorHnadler;
