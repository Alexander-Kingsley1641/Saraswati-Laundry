import express from "express";
import { qrisCallback } from "../controllers/qris.controller.js";

const router = express.Router();

router.post("/callback", qrisCallback);

export default router;
