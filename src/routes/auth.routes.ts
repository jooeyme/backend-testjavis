import { Router } from "express";
import { register, login, logout } from "../constrollers/auth.controller.js";
import { authMiddleware } from "../middleware/auth.ts";
import rateLimit from "express-rate-limit";

const loginLimiter = rateLimit({
    windowMs: 60 * 1000,
    max: 5,
    message: "Too many login attempts"
})

const router = Router();

router.post("/register", register);
router.post("/login", loginLimiter, login);
router.post("/logout", authMiddleware, logout);

export default router;