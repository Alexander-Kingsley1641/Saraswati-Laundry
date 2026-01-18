// Placeholder for pembayaran controller.
import { db } from "../config/db.js";

export const buatQris = async (req, res) => {
  const { laundry_item_id, total, email } = req.body;

  const [result] = await db.execute(
    `INSERT INTO pembayaran
     (laundry_item_id, metode, total_bayar, email_pembayaran, status)
     VALUES (?, 'qris', ?, ?, 'menunggu_pembayaran')`,
    [laundry_item_id, total, email]
  );

  const pembayaranId = result.insertId;

  // SIMULASI PROVIDER (NANTI GANTI API PROVIDER ASLI)
  const referenceId = `QRIS-${Date.now()}`;

  await db.execute(
    `INSERT INTO pembayaran_qris
     (pembayaran_id, provider, reference_id, qr_string, status)
     VALUES (?, ?, ?, ?, 'menunggu')`,
    [
      pembayaranId,
      process.env.QRIS_PROVIDER,
      referenceId,
      "QR_STRING_SIMULASI"
    ]
  );

  res.json({
    reference_id: referenceId,
    qr_string: "QR_STRING_SIMULASI"
  });
};
