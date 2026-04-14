import express from "express";
import { register, login } from "../controller/auth.js";

const router = express.Router();
router.post("/api/register", register);
router.post("/api/login", login);

export default router;