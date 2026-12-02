import { jwtHelpers } from "../utils/jwtHelpers";
const verifyToken = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        res.status(401).json({
            success: false,
            message: "invalid token",
        });
        return;
    }
    try {
        const decode = jwtHelpers.verifyToken(authHeader);
        req.user = decode;
        next();
    }
    catch {
        res.status(401).json({
            success: false,
            message: "invalid token",
        });
    }
};
const authorizedRole = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: "not the owner",
            });
        }
        next();
    };
};
export const authMiddleware = {
    verifyToken,
    authorizedRole,
};
//# sourceMappingURL=auth.middleware.js.map