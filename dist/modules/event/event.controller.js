import { eventService } from "./event.service";
import sendResponse from "../../utils/sendResponse";
import AppError from "../../utils/AppError";
const { createEventIntoDB, getEventSerach, getSingleEvent, updateEventIntoDB, deleteEventIntoDB, } = eventService;
const createEvent = async (req, res, next) => {
    try {
        const organizerId = req.user.id;
        const result = await createEventIntoDB(req.body, organizerId);
        sendResponse(res, {
            statusCode: 201,
            success: true,
            message: "Event created successfully",
            data: result,
        });
    }
    catch (error) {
        next(error);
    }
};
const getSearchAllEvent = async (req, res, next) => {
    try {
        const result = await getEventSerach(req.query.search);
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Events retrieved successfully",
            data: result,
        });
    }
    catch (error) {
        next(error);
    }
};
const getSingleEventByID = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            throw new AppError(400, "Bad Request", [
                {
                    field: "id",
                    message: "invalid id",
                },
            ]);
        }
        const result = await getSingleEvent(id);
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Event retrieved successfully",
            data: result,
        });
    }
    catch (error) {
        next(error);
    }
};
const updateEventByOrganizer = async (req, res, next) => {
    try {
        const eventId = Number(req.params.id);
        const userId = req.user.id;
        const result = await updateEventIntoDB(eventId, userId, req.body);
        res.status(200).json({
            success: true,
            message: "Event updated successfully",
            data: result,
        });
    }
    catch (error) {
        next(error);
    }
};
const deleteEvent = async (req, res, next) => {
    try {
        const eventId = Number(req.params.id);
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError(401, "Unauthorized", [
                {
                    field: "id",
                    message: "not the owner",
                },
            ]);
        }
        await deleteEventIntoDB(eventId, userId);
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Event deleted successfully",
            data: null,
        });
    }
    catch (error) {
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
//# sourceMappingURL=event.controller.js.map