import { NextFunction, RequestHandler, type Request, type Response } from "express";
declare const getBookings: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const bookingController: {
    createBooking: RequestHandler<import("express-serve-static-core").ParamsDictionary, any, any, import("qs").ParsedQs, Record<string, any>>;
    getBookings: typeof getBookings;
    cancelBooking: RequestHandler<import("express-serve-static-core").ParamsDictionary, any, any, import("qs").ParsedQs, Record<string, any>>;
};
export {};
//# sourceMappingURL=booking.controller.d.ts.map