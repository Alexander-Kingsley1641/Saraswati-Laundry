import express from "express";
import {
  buatLaundry,
  updateStatus,
  laundryUser,
  laundryAdmin
} from "../controllers/laundry.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { roleMiddleware } from "../middlewares/role.middleware.js";
import { adminRoleMiddleware } from "../middlewares/admin-role.middleware.js";

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  roleMiddleware(["admin", "owner"]),
  buatLaundry
);

router.get(
  "/user",
  authMiddleware,
  roleMiddleware(["user"]),
  laundryUser
);

router.get(
  "/admin",
  authMiddleware,
  roleMiddleware(["admin", "owner"]),
  laundryAdmin
);

router.patch(
  "/:id/status",
  authMiddleware,
  roleMiddleware(["admin", "owner"]),
  updateStatus
);

export default router;
