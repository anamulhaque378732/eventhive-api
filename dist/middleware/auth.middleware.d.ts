import { RequestHandler, Request, Response, NextFunction } from "express";
declare const authorizedRole: (...roles: string[]) => (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
export declare const authMiddleware: {
    verifyToken: RequestHandler<import("express-serve-static-core").ParamsDictionary, any, any, import("qs").ParsedQs, Record<string, any>>;
    authorizedRole: typeof authorizedRole;
};
export {};
//# sourceMappingURL=auth.middleware.d.ts.map