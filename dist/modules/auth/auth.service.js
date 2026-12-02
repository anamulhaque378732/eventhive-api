import bcrypt from "bcrypt";
import { pool } from "../../config/db";
import { jwtHelpers } from "../../utils/jwtHelpers";
import AppError from "../../utils/AppError";
const createUserIntoDB = async (payload) => {
    const { name, email, password, role } = payload;
    if (!name || !email || !password) {
        throw new AppError(400, "validation Error", [
            {
                field: "name, email, password",
                message: "Name, Email and password is required",
            },
        ]);
    }
    const user = await pool.query(`
    SELECT id FROM users WHERE email =$1
    `, [email]);
    if (user.rows.length > 0) {
        throw new AppError(409, "Conflict", [
            {
                field: "email",
                message: "email already registered",
            },
        ]);
    }
    const hashPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(`
    INSERT INTO users(name,email,password,role) VALUES ($1,$2,$3, COALESCE ($4,'attendee')) RETURNING *
    `, [name, email, hashPassword, role]);
    delete result.rows[0].password;
    return result.rows[0];
};
const loginUserIntoDB = async (payload) => {
    const { email, password } = payload;
    if (!email || !password) {
        throw new AppError(400, "validation Error", [
            {
                field: "email, password",
                message: "email and password is required",
            },
        ]);
    }
    const user = await pool.query(`
    SELECT * FROM users WHERE email =$1
    `, [email]);
    if (user.rows.length === 0) {
        throw new AppError(401, "Unauthorized", [
            {
                field: "user",
                message: "please type valid email password",
            },
        ]);
    }
    const validatePassword = await bcrypt.compare(password, user.rows[0].password);
    if (!validatePassword) {
        throw new AppError(401, "Unauthorized", [
            {
                field: "email, passowrd",
                message: "invalid email or password",
            },
        ]);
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
//# sourceMappingURL=auth.service.js.map