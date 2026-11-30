import { authService } from "./auth.service";
import { NextFunction, type Request, type Response } from "express";

const { createUserIntoDB, loginUserIntoDB } = authService;

const createUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await createUserIntoDB(req.body);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    next(error);
  }
};

const loginUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await loginUserIntoDB(req.body);
    res.status(200).json({
      success: true,
      message: "Login successfully",
      data: result,
    });
  } catch (error: any) {
    next(error);
  }
};

export const authController = {
  createUser,
  loginUser,
};
