import { pool } from "../../config/db";
import AppError from "../../utils/AppError";
const createBookingIntoDB = async (payload, userId) => {
    const { event_id, tickets_booked } = payload;
    const event = await pool.query(`
  SELECT * FROM events 
  WHERE id =$1
  
  `, [event_id]);
    if (event.rows.length === 0) {
        throw new AppError(404, "Not Found", [
            {
                field: "event",
                message: "event not found",
            },
        ]);
    }
    if (!Number.isInteger(tickets_booked) || tickets_booked <= 0) {
        throw new AppError(400, "Validation Error", [
            {
                field: "tickets_booked",
                message: "Tickets booked must be at least 1",
            },
        ]);
    }
    const eventInfo = event.rows[0];
    if (Number(eventInfo.organizer_id) === Number(userId)) {
        throw new AppError(403, "Forbidden", [
            {
                field: "organizer_id",
                message: "organizers cannot book their own events",
            },
        ]);
    }
    if (new Date(eventInfo.date) < new Date()) {
        throw new AppError(400, "validation Error", [
            {
                field: "date",
                message: "event date already passed",
            },
        ]);
    }
    if (eventInfo.available_seats < tickets_booked) {
        throw new AppError(400, "Bad Request", [
            {
                field: "available_seats",
                message: "Sold Out",
            },
        ]);
    }
    const total_price = eventInfo.price * tickets_booked;
    const updateSeats = await pool.query(`
  UPDATE events 
  SET available_seats = available_seats - $1
  WHERE id =$2 AND available_seats >=$1
  RETURNING *
  
  `, [tickets_booked, event_id]);
    if (updateSeats.rows.length === 0) {
        throw new AppError(400, "Bad Request", [
            {
                field: "available_seats",
                message: "Sold Out",
            },
        ]);
    }
    const result = await pool.query(`
    INSERT INTO bookings 
    (event_id,attendee_id,tickets_booked,total_price)
    VALUES ($1, $2, $3, $4)
    
    RETURNING *
    `, [event_id, userId, tickets_booked, total_price]);
    return result.rows[0];
};
const getBookingsForUserIdFromDB = async (userId) => {
    const result = await pool.query(`
  SELECT 
      bookings.id,
      bookings.tickets_booked,
      bookings.total_price,
      bookings.status,
      bookings.created_at,
      events.id AS event_id,
      events.title,
      events.date,
      events.location

    FROM bookings

    JOIN events
    ON bookings.event_id = events.id

    WHERE bookings.attendee_id = $1

    ORDER BY bookings.created_at DESC
    `, [userId]);
    const bookings = result.rows.map((row) => ({
        id: row.id,
        event: {
            id: row.event_id,
            title: row.title,
            date: row.date,
            location: row.location,
        },
        tickets_booked: row.tickets_booked,
        total_price: row.total_price,
        status: row.status,
        created_at: row.created_at,
    }));
    return bookings;
};
const cancelBookingsFromDB = async (bookingId, userId) => {
    const booking = await pool.query(`
  SELECT * FROM bookings WHERE id =$1

  `, [bookingId]);
    if (booking.rows.length === 0) {
        throw new AppError(404, "Not Found", [
            {
                field: "booking",
                message: "booking not found",
            },
        ]);
    }
    const bookinginfo = booking.rows[0];
    if (Number(bookinginfo.attendee_id) !== Number(userId)) {
        throw new AppError(403, "Forbidden", [
            {
                field: "attendee_id",
                message: "booking belongs to another user",
            },
        ]);
    }
    if (bookinginfo.status === "cancelled") {
        throw new AppError(409, "Conflict", [
            {
                field: "status",
                message: "already cancelled",
            },
        ]);
    }
    const event = await pool.query(`
  SELECT date FROM events WHERE id =$1
  
  `, [bookinginfo.event_id]);
    if (event.rows.length === 0) {
        throw new AppError(404, "Not Found", [
            {
                field: "event",
                message: "event not found",
            },
        ]);
    }
    if (new Date(event.rows[0].date) < new Date()) {
        throw new AppError(400, "Bad Request", [
            {
                field: "date",
                message: "event already passed",
            },
        ]);
    }
    const result = await pool.query(`
    UPDATE bookings
    SET status = 'cancelled',
        updated_at = NOW()
    WHERE id = $1 AND status ='confirmed'
    RETURNING *
    `, [bookingId]);
    if (result.rows.length === 0) {
        throw new AppError(409, "Conflict", [
            {
                field: "status",
                message: "Booking is already cancelled",
            },
        ]);
    }
    await pool.query(`
  UPDATE events 
  SET available_seats = available_seats + $1
    WHERE id = $2
  
  `, [bookinginfo.tickets_booked, bookinginfo.event_id]);
    return result.rows[0];
};
export const bookingService = {
    createBookingIntoDB,
    getBookingsForUserIdFromDB,
    cancelBookingsFromDB,
};
//# sourceMappingURL=booking.service.js.map