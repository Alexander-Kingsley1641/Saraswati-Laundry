import { db } from "../config/db.js";

export const LaundryModel = {
  buat({ userId, adminId, catatan }) {
    return db.execute(
      `INSERT INTO laundry_items (user_id, dibuat_oleh, catatan)
       VALUES (?, ?, ?)`,
      [userId, adminId, catatan]
    );
  },

  updateStatus(id, status) {
    return db.execute(
      `UPDATE laundry_items SET status = ? WHERE id = ?`,
      [status, id]
    );
  },

  byUser(userId) {
    return db.execute(
      `SELECT * FROM laundry_items
       WHERE user_id = ?
       ORDER BY dibuat_pada DESC`,
      [userId]
    );
  },

  semua() {
    return db.execute(
      `SELECT * FROM laundry_items
       ORDER BY dibuat_pada DESC`
    );
  }
};
