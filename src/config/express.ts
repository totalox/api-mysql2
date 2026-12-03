import express, { Express } from "express";
import cors from "cors";

const app: Express = express();

app.use(cors({ origin: "http://localhost: 5176" }));
app.use(express.json());

export default app;
