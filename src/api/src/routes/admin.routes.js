import express from "express";
import {
  daftarUser,
  buatAdmin,
  updateAdminRole,
  setAktifAdmin,
  hapusAdmin
} from "../controllers/admin.controller.js";

import { authMiddleware } from "../middlewares/auth.middleware.js";
import { roleMiddleware } from "../middlewares/role.middleware.js";

const router = express.Router();

router.use(authMiddleware, roleMiddleware(["owner"]));

router.get("/users", daftarUser);
router.post("/create", buatAdmin);
router.patch("/:id/update-role", updateAdminRole);
router.patch("/:id/activate", setAktifAdmin);
router.delete("/:id", hapusAdmin);

export default router;
