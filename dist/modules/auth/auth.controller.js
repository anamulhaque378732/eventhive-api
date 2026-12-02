import sendResponse from "../../utils/sendResponse";
import { authService } from "./auth.service";
const { createUserIntoDB, loginUserIntoDB } = authService;
const createUser = async (req, res, next) => {
    try {
        const result = await createUserIntoDB(req.body);
        sendResponse(res, {
            statusCode: 201,
            success: true,
            message: "User registered successfully",
            data: result,
        });
    }
    catch (error) {
        next(error);
    }
};
const loginUser = async (req, res, next) => {
    try {
        const result = await loginUserIntoDB(req.body);
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Login successfully",
            data: result,
        });
    }
    catch (error) {
        next(error);
    }
};
export const authController = {
    createUser,
    loginUser,
};
//# sourceMappingURL=auth.controller.js.map