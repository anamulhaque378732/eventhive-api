import { authMiddleware } from "../../middleware/auth.middleware";

import { eventController } from "./event.controller";
import { Router } from "express";

const router = Router();

const { createEvent, getSearchAllEvent, getSingleEventByID } = eventController;

const { verifyToken, authorizedRole } = authMiddleware;

router.post("/events", verifyToken, authorizedRole("organizer"), createEvent);

router.get("/", getSearchAllEvent);
router.get("/:id", getSingleEventByID);

export const eventRoute = router;
