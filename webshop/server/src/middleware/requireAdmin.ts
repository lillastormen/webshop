/*import type { RequestHandler } from "express";
import { supabase } from "../db/supabase.js";

export const requireAdmin: RequestHandler = async (req, res, next) => {
  const token = req.get("Authorization")?.match(/^Bearer\s+(\S+)$/i)?.[1];

  if (!token) {
    res.status(401).json({ error: "Authentication required" });
    return;
  }

  const { data, error } = await supabase.auth.getUser(token);

  if (error && (!error.status || error.status >= 500)) {
    res.status(503).json({ error: "Authentication service unavailable" });
    return;
  }

  if (error || !data.user) {
    res.status(401).json({ error: "Invalid or expired access token" });
    return;
  }

  if (data.user.app_metadata.role !== "admin") {
    res.status(403).json({ error: "Admin access required" });
    return;
  }

  next();
};*/
