import "dotenv/config";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "../types/db.types.js";

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY;

if (!supabaseUrl || !supabaseSecretKey) {
    throw new Error("SUPABASE_URL and SUPABASE_SECRET_KEY must be set");
}

export const supabase = createClient<Database>(
    supabaseUrl,
    supabaseSecretKey
)
