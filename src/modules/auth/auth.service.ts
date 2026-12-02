import bcrypt from "bcryptjs";
import { pool } from "../../config/db";
import AppError from "../../utils/appError";
import { ILogin, ISignup, TUserRole } from "./auth.interface";
import jwt, { SignOptions } from "jsonwebtoken";

// signup
const signup = async (payload: ISignup) => {
    const { name, email, password } = payload;


    const role: TUserRole = payload.role ?? "attendee";

    // Check valid role
    if (role !== "attendee" && role !== "organizer") {
        throw new AppError(400, "Invalid user role");
    }

    // Check whether email already exists
    const existingUser = await pool.query(
        `SELECT id FROM users WHERE email = $1`,
        [email]
    );

    if (existingUser.rows.length > 0) {
        throw new AppError(409, "Email already registered");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    try {

        // Insert new user into database
        const result = await pool.query(
            `INSERT INTO users (name, email, password, role)
             VALUES ($1, $2, $3, $4)
             RETURNING id, name, email, role, created_at, updated_at`,
            [name, email, hashedPassword, role]
        );

        return result.rows[0];

    } catch (error: unknown) {

        // Handle duplicate email race condition
        if (
            typeof error === "object" &&
            error !== null &&
            "code" in error &&
            error.code === "23505"
        ) {
            throw new AppError(409, "Email already registered");
        }

        throw error;
    }
};



// login
const login = async (payload: ILogin) => {
    const { email, password } = payload;

    const result = await pool.query(
        `SELECT * FROM users WHERE email = $1`,
        [email]
    );
    const user = result.rows[0];

    if (!user) {
        throw new AppError(401, "Invalid email or password");
    }

    // match hashed password
    const isPasswordMatched = await bcrypt.compare(password, user.password);

    if (!isPasswordMatched) {
        throw new AppError(401, "Invalid email or password");
    }

    // JWT secret
    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
        throw new AppError(500, "JWT_SECRET is not configured");
    }

    // Generate JWT token
    const token = jwt.sign(
        {
            id: user.id,
            role: user.role
        },
        jwtSecret,
        {
            expiresIn: process.env.JWT_EXPIRES_IN as SignOptions["expiresIn"]
        }
    );

    // Return token and safe user information
    return {
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    };
};


export const authService = { signup, login }
