import express from "express";
import dotenv from "dotenv";
import { connectDb } from "./configs/ConnectDb.js";
dotenv.config();

const app = express();

app.get("/", (req, res) => {
    res.json("Welcome to server..")
})
const port = process.env.PORT || 8000;
app.listen(port, () => {
    console.log(`Server started at port ${port}`)
    connectDb();
})