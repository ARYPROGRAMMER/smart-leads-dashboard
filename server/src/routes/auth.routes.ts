import express from "express";
import * as authController from "../controllers/auth.controller";
import { authenticate } from "../middleware/authenticate";
import { validateRequest } from "../middleware/validateRequest";
const router = express.Router();
router.post("/register", validateRequest({ body: authController.registerSchema }), authController.register);
router.post("/login", validateRequest({ body: authController.loginSchema }), authController.login);
router.get("/me", authenticate, authController.me);
export default router;
