import { LaundryModel } from "../models/laundry.model.js";

export const buatLaundry = async (req, res) => {
  const { user_id, catatan } = req.body;

  await LaundryModel.buat({
    userId: user_id,
    adminId: req.user.id,
    catatan
  });

  res.json({ message: "Laundry berhasil dibuat" });
};

export const updateStatus = async (req, res) => {
  const { status } = req.body;

  await LaundryModel.updateStatus(req.params.id, status);

  res.json({ message: "Status laundry diperbarui" });
};

export const laundryUser = async (req, res) => {
  const [rows] = await LaundryModel.byUser(req.user.id);
  res.json(rows);
};

export const laundryAdmin = async (req, res) => {
  const [rows] = await LaundryModel.semua();
  res.json(rows);
};
