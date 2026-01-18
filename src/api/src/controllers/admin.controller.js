import { UserModel } from "../models/user.model.js";
import { hashPassword } from "../utils/password.js";
import { db } from "../config/db.js";

export const daftarUser = async (req, res) => {
  const [rows] = await db.execute(
    `SELECT id, nama, email, role, admin_role, aktif, dibuat_pada
     FROM users`
  );
  res.json(rows);
};

export const buatAdmin = async (req, res) => {
  const { nama, email, no_hp, password, admin_role } = req.body;

  if (!["washing", "iron", "cashier"].includes(admin_role)) {
    return res.status(400).json({ message: "Admin role tidak valid" });
  }

  const password_hash = await hashPassword(password);

  await UserModel.create({
    nama,
    email,
    no_hp,
    role: "admin",
    admin_role,
    password_hash
  });

  res.json({ message: "Admin berhasil dibuat" });
};

export const updateAdminRole = async (req, res) => {
  const { admin_role } = req.body;

  if (!["washing", "iron", "cashier"].includes(admin_role)) {
    return res.status(400).json({ message: "Admin role tidak valid" });
  }

  await db.execute(
    `UPDATE users
     SET admin_role=?
     WHERE id=? AND role='admin'`,
    [admin_role, req.params.id]
  );

  res.json({ message: "Role admin diperbarui" });
};

export const setAktifAdmin = async (req, res) => {
  const { aktif } = req.body;

  await db.execute(
    `UPDATE users
     SET aktif=?
     WHERE id=? AND role='admin'`,
    [aktif, req.params.id]
  );

  res.json({ message: "Status admin diperbarui" });
};

export const hapusAdmin = async (req, res) => {
  await db.execute(
    `DELETE FROM users
     WHERE id=? AND role='admin'`,
    [req.params.id]
  );

  res.json({ message: "Admin dihapus" });
};
