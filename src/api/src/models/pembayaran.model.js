import { db } from "../config/db.js";

export const PembayaranModel = {
  buatQris({ laundryItemId, total, email }) {
    return db.execute(
      `INSERT INTO pembayaran
       (laundry_item_id, metode, total_bayar, email_pembayaran, status)
       VALUES (?, 'qris', ?, ?, 'menunggu_pembayaran')`,
      [laundryItemId, total, email]
    );
  },

  setLunas(id) {
    return db.execute(
      `UPDATE pembayaran
       SET status = 'lunas', dibayar_pada = NOW()
       WHERE id = ?`,
      [id]
    );
  }
};
