import { pool } from "../../config/db";
import AppError from "../../utils/AppError";
const createEventIntoDB = async (payload, organizerId) => {
    const { title, description, category, date, location, total_seats, price } = payload;
    if (!title ||
        !description ||
        !category ||
        !date ||
        !location ||
        !total_seats ||
        total_seats <= 0 ||
        price === undefined ||
        price === null ||
        price < 0) {
        throw new AppError(400, "validation Error", [
            { field: "event", message: "Required fields are missing or invalid" },
        ]);
    }
    const available_seats = total_seats;
    const result = await pool.query(`
    
    INSERT INTO events (
      title, 
      description,
      category,
      date,
      location,
      total_seats,
      available_seats,
      price,
      organizer_id
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8, $9) 
     RETURNING *
    `, [
        title,
        description,
        category,
        date,
        location,
        total_seats,
        available_seats,
        price,
        organizerId,
    ]);
    return result.rows[0];
};
const getEventSerach = async (search) => {
    let sql = `SELECT * FROM events`;
    let params = [];
    if (search) {
        sql += ` WHERE title ILIKE $1 OR  description ILIKE $1`;
        params = [`%${search}%`];
    }
    sql += ` ORDER BY created_at DESC`;
    const result = await pool.query(sql, params);
    return result.rows;
};
const getSingleEvent = async (id) => {
    const result = await pool.query(`
  SELECT events.* ,
   users.id AS organizer_user_id,
  users.name AS organizer_name,
  users.email AS organizer_email
  
  FROM events 
  
   INNER JOIN users
    ON events.organizer_id = users.id
  
  WHERE events.id=$1
  
  `, [id]);
    if (result.rows.length === 0) {
        throw new AppError(404, "Not found", [
            {
                field: "event",
                message: "event not found",
            },
        ]);
    }
    const event = result.rows[0];
    const { organizer_name, organizer_email, ...eventData } = event;
    return {
        ...eventData,
        organizer: {
            id: event.organizer_user_id,
            name: event.organizer_name,
            email: event.organizer_email,
        },
    };
};
const updateEventIntoDB = async (eventId, userId, payload) => {
    if (Object.keys(payload).length === 0) {
        throw new AppError(400, "Bad Request", [
            {
                field: "event",
                message: "empty body",
            },
        ]);
    }
    const findEvent = await pool.query(`
  SELECT * FROM events
  WHERE id =$1

  `, [eventId]);
    if (findEvent.rows.length === 0) {
        throw new AppError(404, "Not found", [
            {
                field: "event",
                message: "event not found",
            },
        ]);
    }
    const event = findEvent.rows[0];
    if (Number(event.organizer_id) !== Number(userId)) {
        throw new AppError(403, "Forbidden", [
            {
                field: "organizer_id",
                message: "not the owner",
            },
        ]);
    }
    const { title, description, category, date, location, total_seats, price } = payload;
    let availableSeats;
    if (total_seats !== undefined) {
        const sellingResult = await pool.query(`
      SELECT COALESCE(SUM(tickets_booked),0)AS sold
      FROM bookings 
      WHERE event_id =$1
      AND status ='confirmed'
      
      `, [eventId]);
        if (!Number.isInteger(total_seats) || total_seats <= 0) {
            throw new AppError(400, "Validation Error", [
                {
                    field: "total_seats",
                    message: "Total seats must be a positive integer",
                },
            ]);
        }
        const sold = Number(sellingResult.rows[0].sold);
        if (total_seats < sold) {
            throw new AppError(400, "Bad Request", [
                {
                    field: "total_seats",
                    message: "below tickets sold",
                },
            ]);
        }
        availableSeats = total_seats - sold;
        await pool.query(`
    UPDATE events
    SET available_seats = $1
    WHERE id = $2
    `, [availableSeats, eventId]);
    }
    const result = await pool.query(`
  UPDATE events
              SET title = COALESCE ($1,title ),
                description  = COALESCE ($2, description ),
                category  = COALESCE ($3,category ),
                date = COALESCE ($4, date ),
                location = COALESCE ($5,location ),
                total_seats  = COALESCE ($6, total_seats ),
                available_seats  = COALESCE ($7,  available_seats),
                price = COALESCE ($8, price ),
                updated_at = NOW()
            WHERE id=$9 RETURNING *
  `, [
        title ?? null,
        description ?? null,
        category ?? null,
        date ?? null,
        location ?? null,
        total_seats ?? null,
        availableSeats,
        price ?? null,
        eventId,
    ]);
    return result.rows[0];
};
const deleteEventIntoDB = async (eventId, userId) => {
    const event = await pool.query(`
       SELECT * FROM events WHERE id =$1
  
  `, [eventId]);
    if (event.rows.length === 0) {
        throw new AppError(404, "Not found", [
            {
                field: "event",
                message: "event not found",
            },
        ]);
    }
    if (Number(event.rows[0].organizer_id) !== Number(userId)) {
        throw new AppError(403, "Forbidden", [
            {
                field: "organizer_id",
                message: "not the owner",
            },
        ]);
    }
    const bookings = await pool.query(`
    SELECT id FROM bookings
    WHERE event_id =$1
    AND status ='confirmed'
    `, [eventId]);
    if (bookings.rows.length > 0) {
        throw new AppError(400, "Bad Request", [
            {
                field: "status",
                message: "event has confirmed bookings",
            },
        ]);
    }
    await pool.query(`
    DELETE FROM events 
    WHERE id = $1
    
    `, [eventId]);
    return null;
};
export const eventService = {
    createEventIntoDB,
    getEventSerach,
    getSingleEvent,
    updateEventIntoDB,
    deleteEventIntoDB,
};
//# sourceMappingURL=event.service.js.map