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
    };
  }
  const eventInfo = event.rows[0];

  if (eventInfo.organizer_id === userId) {
    throw {
      statusCode: 403,
      message: "Forbidden (organizers cannot book their own events)",
    };
  }

  if (new Date(eventInfo.date) < new Date()) {
    throw { statusCode: 403, message: "Bad Request" };
  }

  if (eventInfo.available_seats < tickets_booked) {
    throw {
      statusCode: 400,
      message: "Bad Request (Sold Out / Insufficient seats)",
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

export const bookingService = {
  createBookingIntoDB,
};
