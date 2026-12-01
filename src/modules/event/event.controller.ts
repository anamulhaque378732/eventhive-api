import {
  NextFunction,
  RequestHandler,
  type Request,
  type Response,
} from "express";
import { eventService } from "./event.service";
import sendResponse from "../../utils/sendResponse";

const {
  createEventIntoDB,
  getEventSerach,
  getSingleEvent,
  updateEventIntoDB,
  deleteEventIntoDB,
} = eventService;

const createEvent = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const organizerId = req.user!.id;

    const result = await createEventIntoDB(req.body, organizerId);
    sendResponse(res, {
      statusCode: 201,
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

    sendResponse(res, {
      statusCode: 200,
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
      throw {
        statusCode: 400,
        message: "Bad Request",
        errors: [
          {
            field: "id",
            message: "invalid id",
          },
        ],
      };
    }

    const result = await getSingleEvent(id);
    sendResponse(res, {
      statusCode: 200,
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

const deleteEvent: RequestHandler = async (req, res, next) => {
  try {
    const eventId = Number(req.params.id);
    const userId = req.user?.id;

    if (!userId) {
      throw {
        statusCode: 401,
        message: "Bad Request",
        errors: [
          {
            field: "id",
            message: "not the owner",
          },
        ],
      };
    }
    await deleteEventIntoDB(eventId, userId);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Event deleted successfully",
      data: null,
    });
  } catch (error) {
    next(error);
  }
};

export const eventController = {
  createEvent,
  getSearchAllEvent,
  getSingleEventByID,
  updateEventByOrganizer,
  deleteEvent,
};
