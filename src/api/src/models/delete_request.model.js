import { DeleteRequestModel } from "../models/delete_request.model.js";
import { db } from "../config/db.js";

export const requestDelete = async (req, res) => {
  await DeleteRequestModel.request({
    laundryId: req.params.id,
    adminId: req.user.id,
    alasan: req.body.alasan
  });

  res.json({ message: "Permintaan hapus dikirim" });
};

export const approveDelete = async (req, res) => {
  await DeleteRequestModel.approve({
    id: req.params.id,
    ownerId: req.user.id
  });

  await db.execute(
    `DELETE FROM laundry_items WHERE id = ?`,
    [req.body.laundry_id]
  );

  res.json({ message: "Laundry dihapus" });
};
