import { NextFunction, RequestHandler, type Request, type Response } from "express";
declare const createEvent: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const eventController: {
    createEvent: typeof createEvent;
    getSearchAllEvent: RequestHandler<import("express-serve-static-core").ParamsDictionary, any, any, import("qs").ParsedQs, Record<string, any>>;
    getSingleEventByID: RequestHandler<import("express-serve-static-core").ParamsDictionary, any, any, import("qs").ParsedQs, Record<string, any>>;
    updateEventByOrganizer: RequestHandler<import("express-serve-static-core").ParamsDictionary, any, any, import("qs").ParsedQs, Record<string, any>>;
    deleteEvent: RequestHandler<import("express-serve-static-core").ParamsDictionary, any, any, import("qs").ParsedQs, Record<string, any>>;
};
export {};
//# sourceMappingURL=event.controller.d.ts.map