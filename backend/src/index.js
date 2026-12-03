import express from "express";
import dotenv from "dotenv";
import { connectDb } from "./configs/ConnectDb.js";
import cookieParser from "cookie-parser";
import authRouter from "./routes/Auth.route.js";
dotenv.config();

const app = express();
app.use(express.json());
app.use(cookieParser())


app.use("/api/auth", authRouter)
app.get("/", (req, res) => {
    res.json("Welcome to server..")
})
const port = process.env.PORT || 8000;
app.listen(port, () => {
    console.log(`Server started at port ${port}`)
    connectDb();
})