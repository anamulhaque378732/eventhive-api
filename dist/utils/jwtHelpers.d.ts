import { JwtPayload } from "jsonwebtoken";
declare const genaratetoken: (payload: JwtPayload) => string;
declare const verifyToken: (token: string) => string | JwtPayload;
export declare const jwtHelpers: {
    genaratetoken: typeof genaratetoken;
    verifyToken: typeof verifyToken;
};
export {};
//# sourceMappingURL=jwtHelpers.d.ts.map