import { type Request, type Response } from "express";
import { eventService } from "./event.service";

const { createEventIntoDB } = eventService;

const createEvent = async (req: Request, res: Response) => {
  try {
    const organizerId = req.user!.id;

    const result = await createEventIntoDB(req.body, organizerId);

    res.status(201).json({
      success: true,
      message: "Event created successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(error?.statusCode || 500).json({
      success: false,
      message: error.message,
    });
  }
};

export const eventController = { createEvent };
