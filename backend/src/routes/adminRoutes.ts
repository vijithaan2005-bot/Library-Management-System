
import { adminLogin } from "../controllers/adminController";
import express from "express";

const router = express.Router();

// Admin login only
router.post('/adLogin', adminLogin);

export default router;
