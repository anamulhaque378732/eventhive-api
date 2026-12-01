import { pool } from "../../config/db";

const createBookingIntoDB = async (
  payload: { event_id: number; tickets_booked: number },
  userId: number,
) => {
  const { event_id, tickets_booked } = payload;

  const event = await pool.query(
    `
  SELECT * FROM events 
  WHERE id =$1
  
  `,
    [event_id],
  );

  if (event.rows.length === 0) {
    throw {
      statusCode: 404,
      message: "Not Found",
      errors: [
        {
          field: "event",
          message: "event not found",
        },
      ],
    };
  }

  if (tickets_booked <= 0) {
    throw {
      statusCode: 400,
      message: "Validation Error",
      errors: [
        {
          field: "tickets_booked",
          message: "Tickets booked must be at least 1",
        },
      ],
    };
  }

  const eventInfo = event.rows[0];

  if (eventInfo.organizer_id === userId) {
    throw {
      statusCode: 403,
      message: "Forbidden",
      errors: [
        {
          field: "organizer_id",
          message: "organizers cannot book their own events",
        },
      ],
    };
  }

  if (new Date(eventInfo.date) < new Date()) {
    throw {
      statusCode: 400,
      message: "validation Error",
      errors: [
        {
          field: "date",
          message: "event already passed",
        },
      ],
    };
  }

  if (eventInfo.available_seats < tickets_booked) {
    throw {
      statusCode: 400,
      message: "Bad Request",
      errors: [
        {
          field: "available_seats",
          message: "Sold Out",
        },
      ],
    };
  }

  const total_price = eventInfo.price * tickets_booked;

  await pool.query(
    `
  UPDATE events 
  SET available_seats = available_seats - $1
  WHERE id=$2
  
  `,
    [tickets_booked, event_id],
  );

  const result = await pool.query(
    `
    INSERT INTO bookings 
    (event_id,attendee_id,tickets_booked,total_price)
    VALUES ($1, $2, $3, $4)
    
    RETURNING *
    `,
    [event_id, userId, tickets_booked, total_price],
  );

  return result.rows[0];
};

const getBookingsForUserIdFromDB = async (userId: string) => {
  const result = await pool.query(
    `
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
    `,
    [userId],
  );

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

const cancelBookingsFromDB = async (bookingId: number, userId: number) => {
  const booking = await pool.query(
    `
  SELECT * FROM bookings WHERE id =$1

  `,
    [bookingId],
  );

  if (booking.rows.length === 0) {
    throw {
      statusCode: 404,
      message: "Not Found",
      errors: [
        {
          field: "booking",
          message: "booking not found",
        },
      ],
    };
  }

  const bookinginfo = booking.rows[0];

  if (bookinginfo.attendee_id !== userId) {
    throw {
      statusCode: 403,
      message: "Forbidden",
      errors: [
        {
          field: "attendee_id",
          message: "booking belongs to another user",
        },
      ],
    };
  }

  if (bookinginfo.status === "cancelled") {
    throw {
      statusCode: 409,
      message: "Conflict",
      errors: [
        {
          field: "status",
          message: "already cancelled",
        },
      ],
    };
  }

  const event = await pool.query(
    `
  SELECT date FROM events WHERE id =$1
  
  `,
    [bookinginfo.event_id],
  );

  if (new Date(event.rows[0].data) < new Date()) {
    throw {
      statusCode: 400,
      message: "Bad Request",
      errors: [
        {
          field: "date",
          message: "event already passed",
        },
      ],
    };
  }

  const result = await pool.query(
    `
    UPDATE bookings
    SET status = 'cancelled',
        updated_at = NOW()
    WHERE id = $1
    RETURNING *
    `,
    [bookingId],
  );

  await pool.query(
    `
  UPDATE events 
  SET available_seats = available_seats + $1
    WHERE id = $2
  
  `,
    [bookinginfo.tickets_booked, bookinginfo.event_id],
  );

  return result.rows[0];
};

export const bookingService = {
  createBookingIntoDB,
  getBookingsForUserIdFromDB,
  cancelBookingsFromDB,
};
