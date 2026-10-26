import express from "express";
import cors from "cors";
import "dotenv/config";
import { productRouter } from "./products/productRoutes.js";

export const app = express();

app.use(
    cors({origin: process.env.FRONTEND_URL})
);

app.use(express.json());

app.use("/api/products", productRouter);
