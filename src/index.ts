import app from "./config/express";
import "dotenv/config";
import authRoutes from "./modules/auth/auth.route";
import { pool } from "./config/db";
import { Request, Response } from "express";

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    const connection = await pool.getConnection();
    console.log("MySQL connected successfully");
    connection.release();

    function listening() {
      console.log(`Server running on port ${PORT} at http://localhost:${PORT}`);
    }

    app.listen(PORT, listening);
  } catch (err) {
    console.error(
      "Error connecting to MySQL",
    );
    return;
  }
  console.log(
    `Server is running on port ${PORT}, access it at http://localhost:${PORT}`,
  );
}

startServer();

app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "API is working",
  });
});

app.use(authRoutes);
