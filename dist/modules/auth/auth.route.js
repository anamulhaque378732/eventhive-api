import { Router } from "express";
import { authController } from "./auth.controller";
const { createUser, loginUser } = authController;
const router = Router();
router.post("/signup", createUser);
router.post("/login", loginUser);
export const userRoute = router;
//# sourceMappingURL=auth.route.js.map