import { UserModel } from "../models/user.model.js";
import { comparePassword } from "../utils/password.js";
import { signToken } from "../utils/jwt.js";

export const login = async (req, res) => {
  const { email, password } = req.body;

  const [rows] = await UserModel.findByEmail(email);
  const user = rows[0];

  if (!user)
    return res.status(404).json({ message: "User tidak ditemukan" });

  const valid = await comparePassword(password, user.password_hash);
  if (!valid)
    return res.status(401).json({ message: "Password salah" });

  const token = signToken({
    id: user.id,
    role: user.role,
    admin_role: user.admin_role
  });

  res.json({
    token,
    user: {
      id: user.id,
      nama: user.nama,
      role: user.role,
      admin_role: user.admin_role
    }
  });
};
