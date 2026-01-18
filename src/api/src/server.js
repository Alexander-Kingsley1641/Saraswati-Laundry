import "dotenv/config";
import app from "./app.js";

app.listern(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
})