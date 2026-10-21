import express from "express";
import cors from "cors";
import "dotenv/config";
import { supabase } from "./db/supabase.js";

export const app = express();

app.use(
    cors({
        origin: process.env.FRONTEND_URL
    })
);

app.use(express.json());

app.get("/api/products", async (_req, res) => {
    try {
        const { data, error } = await supabase
        .from('products')
        .select(`
            name,
            description,
            price,
            stock
        `);

        if (error) {
            throw error;
        }

        res.json(data);
    } catch (error) {
        console.log('Failed to fetch products: ', error);

        res.status(500).json({
            error: 'Failed to fetch products'
        });
    }
});