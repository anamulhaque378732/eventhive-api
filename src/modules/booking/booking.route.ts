import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware";
import { bookingController } from "./booking.controller";

const router = Router();

const { verifyToken, authorizedRole } = authMiddleware;
const { createBooking } = bookingController;
router.post(
  "/",
  verifyToken,
  authorizedRole("attendee", "organizer"),
  createBooking,
);

export const bookingRouter = router;
