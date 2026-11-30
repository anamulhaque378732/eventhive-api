import { RequestHandler, type Request, type Response } from "express";
import { eventService } from "./event.service";

const { createEventIntoDB, getEventSerach, getSingleEvent, updateEvent } =
  eventService;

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

const getSearchAllEvent: RequestHandler = async (req, res) => {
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

const getSingleEventByID: RequestHandler = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "invalid id",
      });
    }

    const result = await getSingleEvent(id);

    res.status(200).json({
      success: true,
      message: "Event retrieved successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "event not found",
    });
  }
};



const updateEventByOrganizer: RequestHandler = async (req, res) => {
  try {
    const id = req.params.id;
    const result = await updateEvent(id as string, req.body);
    res.status(200).json({
      success: true,
      message: "Event updated successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : "Something went wrong",
    });
  }
};

export const eventController = {
  createEvent,
  getSearchAllEvent,
  getSingleEventByID,
  updateEventByOrganizer
};
