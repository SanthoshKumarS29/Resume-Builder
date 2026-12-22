import express from "express";
import { register, login, verifyOtp, getCurrentUser } from "../controllers/UserController.js";
import authMiddleware from "../middleware/AuthMiddleware.js";

const router = express.Router();

router.post('/register',register);
router.post('/verify/otp', verifyOtp);
router.post('/login', login);

router.get('/me', authMiddleware, getCurrentUser);

export default router;