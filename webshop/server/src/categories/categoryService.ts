import { asc, eq } from "drizzle-orm";
import { db } from "../db/index.js";
import { categories } from "../db/schema.js";
import type {
  Category,
  CreateCategoryInput,
  UpdateCategoryInput,
} from "./types.js";

const categoryColumns = { id: categories.id, name: categories.name };

export async function getCategoryById(id: number): Promise<Category | null> {
  const [category] = await db
    .select(categoryColumns)
    .from(categories)
    .where(eq(categories.id, id));

  return category ?? null;
}

export async function getCategories(): Promise<Category[]> {
  return db
    .select(categoryColumns)
    .from(categories)
    .orderBy(asc(categories.id));
}

export async function createCategory(
  category: CreateCategoryInput,
): Promise<Category> {
  const [createdCategory] = await db
    .insert(categories)
    .values({ name: category.name })
    .returning(categoryColumns);

  return createdCategory;
}

export async function updateCategory(
  id: number,
  updateInput: UpdateCategoryInput,
): Promise<Category | null> {
  if (updateInput.name === undefined) {
    return getCategoryById(id);
  }

  const [updateCategory] = await db
    .update(categories)
    .set({ name: updateInput.name })
    .where(eq(categories.id, id))
    .returning(categoryColumns);

  return updateCategory ?? null;
}

export async function deleteCategory(id: number): Promise<void> {
  await db.delete(categories).where(eq(categories.id, id));
}
