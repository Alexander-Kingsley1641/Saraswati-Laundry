import { verifyQrisCallback } from "../utils/qris.js";
import { db } from "../config/db.js";

export const qrisCallback = async (req, res) => {
  const signature = req.headers["x-qris-signature"];

  if (!verifyQrisCallback(req.body, signature)) {
    return res.status(401).json({ message: "Signature tidak valid" });
  }

  const {
    reference_id,
    status,
    paid_at
  } = req.body;

  if (status !== "PAID") {
    return res.json({ message: "Status diabaikan" });
  }

  const [[qris]] = await db.execute(
    `SELECT * FROM pembayaran_qris WHERE reference_id = ?`,
    [reference_id]
  );

  if (!qris) {
    return res.status(404).json({ message: "QRIS tidak ditemukan" });
  }

  await db.execute(
    `UPDATE pembayaran_qris
     SET status='dibayar'
     WHERE id=?`,
    [qris.id]
  );

  await db.execute(
    `UPDATE pembayaran
     SET status='lunas', dibayar_pada=?
     WHERE id=?`,
    [paid_at, qris.pembayaran_id]
  );

  res.json({ message: "Pembayaran berhasil diproses" });
};
