import { RequestHandler } from "express";
import { bookingService } from "./booking.service";

const { createBookingIntoDB } = bookingService;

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

export const bookingController = {
  createBooking,
};
