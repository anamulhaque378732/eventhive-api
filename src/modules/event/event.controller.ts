import {
  NextFunction,
  RequestHandler,
  type Request,
  type Response,
} from "express";
import { eventService } from "./event.service";

const { createEventIntoDB, getEventSerach, getSingleEvent, updateEventIntoDB } =
  eventService;

const createEvent = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const organizerId = req.user!.id;

    const result = await createEventIntoDB(req.body, organizerId);

    res.status(201).json({
      success: true,
      message: "Event created successfully",
      data: result,
    });
  } catch (error: any) {
    next(error);
  }
};

const getSearchAllEvent: RequestHandler = async (
  req,
  res,
  next: NextFunction,
) => {
  try {
    const result = await getEventSerach(req.query.search as string);

    res.status(200).json({
      success: true,
      message: "Events retrieved successfully",
      data: result,
    });
  } catch (error: any) {
    next(error);
  }
};

const getSingleEventByID: RequestHandler = async (
  req,
  res,
  next: NextFunction,
) => {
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
    next(error);
  }
};

const updateEventByOrganizer: RequestHandler = async (
  req,
  res,
  next: NextFunction,
) => {
  try {
    const eventId = Number(req.params.id);
    const userId = req.user!.id;
    const result = await updateEventIntoDB(eventId, userId, req.body);
    res.status(200).json({
      success: true,
      message: "Event updated successfully",
      data: result,
    });
  } catch (error: any) {
    next(error);
  }
};

export const eventController = {
  createEvent,
  getSearchAllEvent,
  getSingleEventByID,
  updateEventByOrganizer,
};
