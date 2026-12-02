import { bookingService } from "./booking.service";
import sendResponse from "../../utils/sendResponse";
import AppError from "../../utils/AppError";
const { createBookingIntoDB, getBookingsForUserIdFromDB, cancelBookingsFromDB, } = bookingService;
const createBooking = async (req, res, next) => {
    try {
        if (!req.user) {
            throw new AppError(401, "Unauthorized user", [
                {
                    field: "user",
                    message: "Unauthorized user",
                },
            ]);
        }
        const result = await createBookingIntoDB(req.body, req.user.id);
        sendResponse(res, {
            statusCode: 201,
            success: true,
            message: "Tickets booked successfully",
            data: result,
        });
    }
    catch (error) {
        next(error);
    }
};
const getBookings = async (req, res, next) => {
    try {
        if (!req.user) {
            throw new AppError(401, "Unauthorized user", [
                {
                    field: "user",
                    message: "Unauthorized user",
                },
            ]);
        }
        const result = await getBookingsForUserIdFromDB(req.user.id);
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Bookings retrieved successfully",
            data: result,
        });
    }
    catch (error) {
        next(error);
    }
};
const cancelBooking = async (req, res, next) => {
    try {
        if (!req.user) {
            throw new AppError(401, "Unauthorized", [
                {
                    field: "user",
                    message: "Unauthorized user",
                },
            ]);
        }
        const bookingId = Number(req.params.id);
        if (!Number.isInteger(bookingId) || bookingId <= 0) {
            throw new AppError(400, "Bad Request", [
                {
                    field: "booking id",
                    message: "Invalid booking ID",
                },
            ]);
        }
        const result = await cancelBookingsFromDB(bookingId, Number(req.user.id));
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Booking cancelled successfully",
            data: result,
        });
    }
    catch (error) {
        next(error);
    }
};
export const bookingController = {
    createBooking,
    getBookings,
    cancelBooking,
};
//# sourceMappingURL=booking.controller.js.map