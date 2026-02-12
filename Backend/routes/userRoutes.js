import { protect, authorizeRoles } from "../middleware/authMiddleware.js";
import express from "express";
import {
  registerUser,
  loginUser,
  getUserDetails,
} from "../controller/userAuth.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", protect, getUserDetails);

export default router;
