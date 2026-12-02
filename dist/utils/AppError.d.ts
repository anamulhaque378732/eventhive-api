interface ErrorDetail {
    field: string;
    message: string;
}
declare class AppError extends Error {
    statusCode: number;
    errors: ErrorDetail[];
    constructor(statusCode: number, message: string, errors?: ErrorDetail[]);
}
export default AppError;
//# sourceMappingURL=AppError.d.ts.map