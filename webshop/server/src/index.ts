import express from "express";
import cors from "cors";
import "dotenv/config";
import { productRouter } from "./products/productRoutes.js";
import { categoryRouter } from "./categories/categoryRoutes.js";
import { orderRouter } from "./orders/orderRoutes.js";
import cookieParser from "cookie-parser";
import { authRouter } from "./auth/authRoutes.js";

export const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL ?? "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());

app.use(cookieParser());

app.use("/api/products", productRouter);
app.use("/api/categories", categoryRouter);
app.use("/api/orders", orderRouter);
app.use("/api/auth", authRouter);
