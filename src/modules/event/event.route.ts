import { authMiddleware } from "../../middleware/auth.middleware";
import { jwtHelpers } from "../../utils/jwtHelpers";
import { eventController } from "./event.controller";
import { Router } from "express";

const router = Router();

const { createEvent } = eventController;

const { verifyToken, authorizedRole } = authMiddleware;

router.post("/events", verifyToken, authorizedRole("organizer"), createEvent);

export const eventRoute = router;
