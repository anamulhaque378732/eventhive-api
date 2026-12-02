
interface ErrorDetail {
  field: string;
  message: string;
}


class AppError extends Error {
  public statusCode: number;
  public errors: ErrorDetail[];

  constructor(
    statusCode: number,
    message: string,
    errors: ErrorDetail[] = [],
  ) {
    super(message);

    this.statusCode = statusCode;
    this.errors = errors;
    this.name = "AppError";

    Error.captureStackTrace(this, this.constructor);
  }
}

export default AppError;