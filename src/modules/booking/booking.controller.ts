import {
  NextFunction,
  RequestHandler,
  type Request,
  type Response,
} from "express";
import { bookingService } from "./booking.service";
import sendResponse from "../../utils/sendResponse";

const {
  createBookingIntoDB,
  getBookingsForUserIdFromDB,
  cancelBookingsFromDB,
} = bookingService;

const createBooking: RequestHandler = async (req, res, next: NextFunction) => {
  try {
    if (!req.user) {
      throw {
        statusCode: 401,
        message: "Unauthorized user",
        errors: [
          {
            field: "user",
            message: "Unauthorized user",
          },
        ],
      };
    }
    const result = await createBookingIntoDB(req.body, req.user.id);
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Tickets booked successfully",
      data: result,
    });
  } catch (error: any) {
    next(error);
  }
};

const getBookings = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      throw {
        statusCode: 401,
        message: "Unauthorized user",
        errors: [
          {
            field: "user",
            message: "Unauthorized user",
          },
        ],
      };
    }

    const result = await getBookingsForUserIdFromDB(req.user.id);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Bookings retrieved successfully",
      data: result,
    });
  } catch (error: any) {
    next(error);
  }
};

const cancelBooking: RequestHandler = async (req, res, next: NextFunction) => {
  try {
    if (!req.user) {
      throw {
        statusCode: 401,
        message: "Unauthorized user",
        errors: [
          {
            field: "user",
            message: "Unauthorized user",
          },
        ],
      };
    }

    const bookingId = Number(req.params.id);

    if (!Number.isInteger(bookingId) || bookingId <= 0) {
      throw {
        statusCode: 400,
        message: "Invalid booking ID",
        errors: [
          {
            field: "booking id",
            message: "Invalid booking ID",
          },
        ],
      };
    }

    const result = await cancelBookingsFromDB(bookingId, Number(req.user.id));

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Booking cancelled successfully",
      data: result,
    });
  } catch (error: any) {
    next(error);
  }
};

export const bookingController = {
  createBooking,
  getBookings,
  cancelBooking,
};
