import { RequestHandler, Request, Response, NextFunction } from "express";
import { jwtHelpers } from "../utils/jwtHelpers";
import { JwtPayload } from "jsonwebtoken";

const verifyToken: RequestHandler = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    res.status(401).json({
      success: false,
      message: "missing/invalid token",
    });
    return;
  }

  try {
    const decode = jwtHelpers.verifyToken(authHeader);

    req.user = decode as JwtPayload;
    next();
  } catch {
    res.status(401).json({
      success: false,
      message: "missing/invalid token",
    });
  }
};

const authorizedRole = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "caller is not an organizer",
      });
    }
    next();
  };
};

export const authMiddleware = {
  verifyToken,
  authorizedRole,
};
