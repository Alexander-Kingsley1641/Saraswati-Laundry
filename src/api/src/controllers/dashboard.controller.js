import { db } from "../config/db.js";

export const dashboardHarian = async (req, res) => {
  const [laundry] = await db.execute(
    `SELECT COUNT(*) total_laundry
     FROM laundry_items
     WHERE DATE(dibuat_pada) = CURDATE()`
  );

  const [uang] = await db.execute(
    `SELECT SUM(total_bayar) total_uang
     FROM pembayaran
     WHERE status='lunas'
     AND DATE(dibuat_pada) = CURDATE()`
  );

  res.json({
    laundry: laundry[0].total_laundry,
    uang: uang[0].total_uang || 0
  });
};
