import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";

export async function authenticate(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Token not provided",
    });
  }
  const token = authHeader.split(" ")[1];

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!);
    (req as Request & { user: string | jwt.JwtPayload }).user = payload;
    next();
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: "Token is invalid or expired",
    });
  }
}
