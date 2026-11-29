import { authMiddleware } from "../../middleware/auth.middleware";

import { eventController } from "./event.controller";
import { Router } from "express";

const router = Router();

const { createEvent, getSearch } = eventController;

const { verifyToken, authorizedRole } = authMiddleware;

router.post("/events", verifyToken, authorizedRole("organizer"), createEvent);

router.get("/events", getSearch);

export const eventRoute = router;
