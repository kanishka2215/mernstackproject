import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cors from "cors";

import adminRouter from "./routes/adminRouter.js";
import customerRouter from "./routes/customerRouter.js";

dotenv.config();
connectDB();

const app = express();

app.use(express.json());
app.use(cors({
  origin:"http://localhost:5173"
}))


app.use("/api/admin", adminRouter);
app.use("/api/customer", customerRouter);

const PORT = process.env.PORT || 5006;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
