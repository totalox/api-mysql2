import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { pool } from "../../config/db";
import { Request, Response } from "express";
import { RowDataPacket, ResultSetHeader } from "mysql2";

export async function register(req: Request, res: Response) {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        message: "Username and password are required",
      });
    }

    if (password.length < 4) {
      return res.status(400).json({
        message: "Password must be at least 4 characters long",
      });
    }

    const [existingUsers] = await pool.query<RowDataPacket[]>(
      "SELECT id FROM users WHERE username = ? LIMIT 1",
      [username],
    );

    if (existingUsers.length > 0) {
      return res.status(409).json({
        message: "Username is already registered",
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const [result] = await pool.query<ResultSetHeader>(
      "INSERT INTO users (username, password_hash) VALUES(?,?)",
      [username, passwordHash],
    );
    return res.status(201).json({
      message: "User registered successfully",
      user: { id: result.insertId, username },
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Failed to register user",
    });
  }
}

export async function login(req: Request, res: Response) {
  const { username, password } = req.body;

  try {
    if (!username || !password) {
      return res.status(400).json({
        message: "Username and password are required",
      });
    }

    const [users] = await pool.query<RowDataPacket[]>(
      `
      SELECT id, username, password_hash FROM users WHERE username = ? LIMIT 1`,
      [username],
    );

    if (users.length === 0) {
      return res.status(401).json({
        message: "Invalid username or password",
      });
    }

    const user = users[0];
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid username or password",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        username: user.username,
      },

      process.env.JWT_SECRET!,

      { expiresIn: "1h" },
    );

    return res.json({
      message: "Login successful",
      user: { id: user.id, username: user.username },
      token,
    });
  } catch (err) {
    return res.status(500).json({
      message: "Login failed",
    });
    console.error(err);
  }
}

export async function listUsers(req: Request, res: Response) {
  try {
    const [users] = await pool.query(`
      SELECT id, username, created_at FROM users ORDER BY id`);
      return res.json(users)
      
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: "Failed to list users",
    });
  }
}
