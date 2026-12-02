import bcrypt from "bcryptjs";
import { db, client } from "./index.js";
import { users } from "./schema.js";

const SALT_ROUNDS = 12;

async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error(
      "ADMIN_EMAIL and/or ADMIN_PASSWORD are missing in server/.env ",
    );
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  await db
    .insert(users)
    .values({ email, passwordHash })
    .onConflictDoNothing({ target: users.email });

  console.log("Admin seed done");
}

seedAdmin()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => client.end());
