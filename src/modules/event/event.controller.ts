import { RequestHandler, type Request, type Response } from "express";
import { eventService } from "./event.service";

const { createEventIntoDB, getEventSerach } = eventService;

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

const getSearch: RequestHandler = async (req, res) => {
  try {
    const result = await getEventSerach(req.query.search as string);

    res.status(200).json({
      success: true,
      message: "Events retrieved successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(200).json({
      success: false,
      message: "Failed to retrieve events",
    });
  }
};

export const eventController = { createEvent, getSearch };
