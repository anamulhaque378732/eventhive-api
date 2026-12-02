import { authMiddleware } from "../../middleware/auth.middleware";
import { eventController } from "./event.controller";
import { Router } from "express";
const router = Router();
const { createEvent, getSearchAllEvent, getSingleEventByID, updateEventByOrganizer, deleteEvent, } = eventController;
const { verifyToken, authorizedRole } = authMiddleware;
router.post("/", verifyToken, authorizedRole("organizer"), createEvent);
router.get("/", getSearchAllEvent);
router.get("/:id", getSingleEventByID);
router.patch("/:id", verifyToken, authorizedRole("organizer"), updateEventByOrganizer);
router.delete("/:id", verifyToken, authorizedRole("organizer"), deleteEvent);
export const eventRoute = router;
//# sourceMappingURL=event.route.js.map