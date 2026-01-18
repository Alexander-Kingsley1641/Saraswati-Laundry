export const adminRoleMiddleware = (roles = []) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.admin_role)) {
      return res.status(403).json({ message: "Akses admin ditolak" });
    }
    next();
  };
};
