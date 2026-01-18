import { db } from "../config/db.js";

export const UserModel = {
  findByEmail(email) {
    return db.execute(
      `SELECT * FROM users WHERE email = ? LIMIT 1`,
      [email]
    );
  },

  create(data) {
    return db.execute(
      `INSERT INTO users (nama, email, no_hp, role, admin_role, password_hash)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        data.nama,
        data.email,
        data.no_hp,
        data.role,
        data.admin_role,
        data.password_hash
      ]
    );
  }
};
