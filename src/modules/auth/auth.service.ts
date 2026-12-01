import bcrypt from "bcrypt";
import { pool } from "../../config/db";
import { jwtHelpers } from "../../utils/jwtHelpers";

// create user

const createUserIntoDB = async (payload: any) => {
  const { name, email, password, role } = payload;

  if (!name || !email || !password) {
    throw {
      statusCode: 400,
      message: "validation failure",
      errors: [
        {
          field: "name, email, password",
          message: "Name, Email and password is required",
        },
      ],
    };
  }

  const user = await pool.query(
    `
    SELECT id FROM users WHERE email =$1
    `,
    [email],
  );

  if (user.rows.length > 0) {
    throw {
      statusCode: 409,
      message: "Conflict",
      errors: [
        {
          field: "email",
          message: "email already registered",
        },
      ],
    };
  }

  const hashPassword = await bcrypt.hash(password, 10);

  const result = await pool.query(
    `
    INSERT INTO users(name,email,password,role) VALUES ($1,$2,$3, COALESCE ($4,'attendee')) RETURNING *
    `,
    [name, email, hashPassword, role],
  );

  delete result.rows[0].password;

  return result;
};

// login user

const loginUserIntoDB = async (payload: {
  email: string;
  password: string;
}) => {
  const { email, password } = payload;

  if (!email || !password) {
    throw {
      statusCode: 400,
      message: "validation failure",
      errors: [
        {
          field: "email, password",
          message: "email and password is required",
        },
      ],
    };
  }

  const user = await pool.query(
    `
    SELECT * FROM users WHERE email =$1
    `,
    [email],
  );

  if (user.rows.length === 0) {
    throw {
      statusCode: 401,
      message: "Unauthorized",
      errors: [
        {
          field: "email, passowrd",
          message: "invalid email or password",
        },
      ],
    };
  }
  const validatePassword = await bcrypt.compare(
    password,
    user.rows[0].password,
  );

  if (!validatePassword) {
    throw {
      statusCode: 401,
      message: "Unauthorized",
      errors: [
        {
          field: "email, passowrd",
          message: "invalid email or password",
        },
      ],
    };
  }

  const token = jwtHelpers.genaratetoken({
    id: user.rows[0].id,
    role: user.rows[0].role,
  });

  delete user.rows[0].password;

  delete user.rows[0].created_at;

  delete user.rows[0].updated_at;

  return { token, user: user.rows[0] };
};

export const authService = {
  createUserIntoDB,
  loginUserIntoDB,
};
