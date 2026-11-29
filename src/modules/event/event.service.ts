import { pool } from "../../config/db";
import { EventCreate } from "./event.interface";

const createEventIntoDB = async (payload: EventCreate, organizerId: number) => {
  const {
    title,
    description,
    category,
    date,
    location,
    total_seats,

    price,
  } = payload;
  if (
    !title ||
    !description ||
    !category ||
    !date ||
    !location ||
    !total_seats ||
    total_seats <= 0 ||
    price === undefined ||
    price === null ||
    price < 0
  ) {
    const error = {
      statusCode: 400,
      message: "validation failure",
    };
    throw error;
  }

  const available_seats = total_seats;

  const result = await pool.query(
    `
    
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
    `,
    [
      title,
      description,
      category,
      date,
      location,
      total_seats,
      available_seats,
      price,
      organizerId,
    ],
  );
  return result.rows[0];
};

export const eventService = {
  createEventIntoDB,
};
