import { Router } from "express";
import { register, login, listUsers } from "../auth/auth.controller";
import { authenticate } from "./auth.middleware";

const router = Router();

router.post("/signup", register);
router.post("/signin", login);
router.get("/users", authenticate, listUsers);

export default router;
