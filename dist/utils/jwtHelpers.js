import jwt from "jsonwebtoken";
import config from "../config/env";
const genaratetoken = (payload) => {
    return jwt.sign(payload, config.JWT_SECRET, {
        expiresIn: (config.JWT_EXPIRES_IN ?? "7d"),
    });
};
const verifyToken = (token) => {
    return jwt.verify(token, config.JWT_SECRET);
};
export const jwtHelpers = {
    genaratetoken,
    verifyToken,
};
//# sourceMappingURL=jwtHelpers.js.map