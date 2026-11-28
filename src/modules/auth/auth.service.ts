import bcrypt from "bcrypt";
import { pool } from "../../config/db";

// create user

const createUserIntoDB = async (payload: any) => {
  const { name, email, password, role } = payload;

  if (!name || !email || !password) {
    throw {
      statusCode: 400,
      message: "validation failure",
    };
  }

  const validateEmail = await pool.query(
    `
    SELECT id FROM users WHERE email =$1
    `,
    [email],
  );

  if (validateEmail.rows.length > 0) {
    throw {
      statusCode: 409,
      message: "email already registered",
    };
  }

  const hashPassword = await bcrypt.hash(password, 10);

  const result = await pool.query(
    `
    INSERT INTO users(name,email,password,role) VALUES ($1,$2,$3,$4) RETURNING *
    `,
    [name, email, hashPassword, role],
  );

  delete result.rows[0].password;

  return result;
};

// login user

const loginUserIntoDB = async (payload:any) => {};

export const authService = {
  createUserIntoDB,
  loginUserIntoDB,
};
