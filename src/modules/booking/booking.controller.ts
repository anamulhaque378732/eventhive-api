import { RequestHandler, type Request, type Response } from "express";
import { bookingService } from "./booking.service";

const {
  createBookingIntoDB,
  getBookingsForUserIdFromDB,
  cancelBookingsFromDB,
} = bookingService;

const createBooking: RequestHandler = async (req, res) => {
  try {
    if (!req.user) {
      throw {
        statusCode: 401,
        message: "Unauthorized user",
      };
    }
    const result = await createBookingIntoDB(req.body, req.user.id);

    res.status(201).json({
      success: true,
      message: "Tickets booked successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getBookings = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw {
        statusCode: 401,
        message: "Unauthorized user",
      };
    }

    const result = await getBookingsForUserIdFromDB(req.user.id);

    res.status(200).json({
      success: true,
      message: "Bookings retrieved successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(200).json({
      success: false,
      message: error.message,
    });
  }
};

const cancelBooking: RequestHandler = async (req, res) => {
  try {
    if (!req.user) {
      throw {
        statusCode: 401,
        message: "Unauthorized user",
      };
    }

    const bookingId = Number(req.params.id);

    if (!Number.isInteger(bookingId) || bookingId <= 0) {
      throw {
        statusCode: 400,
        message: "Invalid booking ID",
      };
    }

    const result = await cancelBookingsFromDB(bookingId, Number(req.user.id));

    res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const bookingController = {
  createBooking,
  getBookings,
  cancelBooking,
};
