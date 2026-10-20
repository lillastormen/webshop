import express from "express";
import cors from "cors";
import "dotenv/config";

export const app = express();

app.use(
    cors({
        origin: process.env.FRONTEND_URL ?? "https://localhost:5173",
    })
);

app.use(express.json());

app.get("/api/check", (_req, res) => {
    res.json({ status: "ok", message: "API up and running"});
});