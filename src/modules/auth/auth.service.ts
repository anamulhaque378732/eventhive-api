import bcrypt from "bcrypt";
import { pool } from "../../config/db";

import jwt, { SignOptions } from "jsonwebtoken";
import config from "../../config/env";

// create user

const createUserIntoDB = async (payload: any) => {
  const { name, email, password, role } = payload;

  if (!name || !email || !password) {
    throw {
      statusCode: 400,
      message: "validation failure",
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

const loginUserIntoDB = async (payload: {
  email: string;
  password: string;
}) => {
  const { email, password } = payload;

  if (!email || !password) {
    throw {
      statusCode: 400,
      message: "validation failure",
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
      message: "invalid email or password",
    };
  }
  const validatePassword = await bcrypt.compare(
    password,
    user.rows[0].password,
  );

  if (!validatePassword) {
    throw {
      statusCode: 401,
      message: "invalid email or password",
    };
  }

  const jwtPayload = {
    id: user.rows[0].id,
    role: user.rows[0].role,
  };

  const token = jwt.sign(jwtPayload, config.JWT_SECRET as string, {
    expiresIn: (config.JWT_EXPIRES_IN ?? "7d") as NonNullable<
      SignOptions["expiresIn"]
    >,
  });

  delete user.rows[0].password;

  delete user.rows[0].created_at;

  delete user.rows[0].updated_at;

  return { token, user: user.rows[0] };

  // console.log();
};

export const authService = {
  createUserIntoDB,
  loginUserIntoDB,
};
