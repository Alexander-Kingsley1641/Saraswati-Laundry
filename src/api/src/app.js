import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import laundryRoutes from "./routes/laundry.routes.js";
import qrisRoutes from "./routes/qris.routes.js";
import adminRoutes from "./routes/admin.routes.js";


const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/admin", adminRoutes);
app.use("/laundry", laundryRoutes);
app.use("/pembayaran/qris", qrisRoutes)

export default app;
