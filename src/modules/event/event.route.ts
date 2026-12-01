import { authMiddleware } from "../../middleware/auth.middleware";

import { eventController } from "./event.controller";
import { Router } from "express";

const router = Router();

const {
  createEvent,
  getSearchAllEvent,
  getSingleEventByID,
  updateEventByOrganizer,
} = eventController;

const { verifyToken, authorizedRole } = authMiddleware;

router.post("/", verifyToken, authorizedRole("organizer"), createEvent);

router.get("/", getSearchAllEvent);
router.get("/:id", getSingleEventByID);

router.patch(
  "/:id",
  verifyToken,
  authorizedRole("organizer"),
  updateEventByOrganizer,
);

export const eventRoute = router;
