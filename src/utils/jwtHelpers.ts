import jwt, { JwtPayload, SignOptions } from "jsonwebtoken";
import config from "../config/env";

const genaratetoken = (payload: JwtPayload) => {
  return jwt.sign(payload, config.JWT_SECRET as string, {
    expiresIn: (config.JWT_EXPIRES_IN ?? "7d") as NonNullable<
      SignOptions["expiresIn"]
    >,
  });
};

const verifyToken = (token: string) => {
  return jwt.verify(token, config.JWT_SECRET as string);
};

export const jwtHelpers = {
  genaratetoken,
  verifyToken,
};
