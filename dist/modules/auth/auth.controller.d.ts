import { NextFunction, type Request, type Response } from "express";
declare const createUser: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const loginUser: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const authController: {
    createUser: typeof createUser;
    loginUser: typeof loginUser;
};
export {};
//# sourceMappingURL=auth.controller.d.ts.map