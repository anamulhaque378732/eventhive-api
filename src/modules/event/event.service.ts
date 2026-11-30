import { pool } from "../../config/db";
import { EventCreateType } from "./event.interface";

const createEventIntoDB = async (
  payload: EventCreateType,
  organizerId: number,
) => {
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

const getEventSerach = async (search: string) => {
  let sql = `SELECT * FROM events`;
  let params: string[] = [];

  if (search) {
    sql = `SELECT * FROM events WHERE title ILIKE $1 OR   description ILIKE $1`;
    params = [`%${search}%`];
  }

  sql = `SELECT * FROM events WHERE title ILIKE $1 OR   description ILIKE $1 ORDER BY created_at DESC`;

  const result = await pool.query(sql, params);

  return result.rows;
};

const getSingleEvent = async (id: number) => {
  const result = await pool.query(
    `
  SELECT events.* ,
   users.id AS organizer_id,
  users.name AS organizer_name,
  users.email AS organizer_email
  
  FROM events 
  
   INNER JOIN users
    ON events.organizer_id = users.id
  
  WHERE events.id=$1
  
  `,
    [id],
  );

  if (result.rows.length === 0) {
    throw {
      statusCode: 404,
      message: "event not found",
    };
  }

  const event = result.rows[0];
  const { organizer_name, organizer_email, ...eventData } = event;

  return {
    ...eventData,
    organizer: {
      id: event.organizer_id,
      name: event.organizer_name,
      email: event.organizer_email,
    },
  };
};

const updateEvent = async (id: string, payload: Partial<EventCreateType>) => {
  const { title, description, category, date, location, total_seats, price } =
    payload;

  const result = await pool.query(
    `
  UPDATE events
              SET title = COALESCE ($1,title ),
                description  = COALESCE ($2, description ),
                category  = COALESCE ($3,category ),
                date = COALESCE ($4, date ),
                location = COALESCE ($5,location ),
                total_seat  = COALESCE ($6, total_seat ),
                price = COALESCE ($7, price )
            WHERE id=$8 RETURNING *
  `,
    [
      title ?? null,
      description ?? null,
      category ?? null,
      date ?? null,
      location ?? null,
      total_seats ?? null,
      price ?? null,
      id,
    ],
  );

  return result.rows[0];
};

export const eventService = {
  createEventIntoDB,
  getEventSerach,
  getSingleEvent,
  updateEvent,
};
