import { Router } from "express";
import { authMiddleware } from "../../middleware/auth.middleware";
import { bookingController } from "./booking.controller";
const router = Router();
const { verifyToken, authorizedRole } = authMiddleware;
const { createBooking, getBookings, cancelBooking } = bookingController;
router.post("/", verifyToken, authorizedRole("attendee", "organizer"), createBooking);
router.get("/", verifyToken, getBookings);
router.patch("/:id/cancel", verifyToken, cancelBooking);
export const bookingRouter = router;
//# sourceMappingURL=booking.route.js.map