import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db } from "../db/index.js";
import { users } from "../db/schema.js";

export type AuthUser = {
  id: number;
  email: string;
};

export async function verifyCredentials(
  email: string,
  password: string,
): Promise<AuthUser | null> {
  const [user] = await db.select().from(users).where(eq(users.email, email));

  if (!user) {
    return null;
  }

  const isValid = await bcrypt.compare(password, user.passwordHash);

  return isValid ? { id: user.id, email: user.email } : null;
}
