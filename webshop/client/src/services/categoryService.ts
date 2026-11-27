import type { Category } from "../types/Category";

import { getAuthHeaders } from "./authHeaders";

const API_URL = import.meta.env.VITE_API_URL;

async function getErrorMessage(
  response: Response,
  fallback: string,
): Promise<string> {
  try {
    const body = await response.json();
    return typeof body?.error === "string" ? body.error : fallback;
  } catch {
    return fallback;
  }
}

export async function getCategories(): Promise<Category[]> {
  const response = await fetch(`${API_URL}/api/categories`);

  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }

  return response.json() as Promise<Category[]>;
}

export async function createCategory(name: string): Promise<Category> {
  const response = await fetch(`${API_URL}/api/categories`, {
    method: "POST",
    headers: {
      ...(await getAuthHeaders()),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name }),
  });

  if (!response.ok) {
    throw new Error(
      await getErrorMessage(response, "Failed to create category"),
    );
  }

  return response.json() as Promise<Category>;
}

export async function updateCategory(
  id: number,
  name: string,
): Promise<Category> {
  const response = await fetch(`${API_URL}/api/categories/${id}`, {
    method: "PATCH",
    headers: {
      ...(await getAuthHeaders()),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name }),
  });

  if (!response.ok) {
    throw new Error(
      await getErrorMessage(response, "Failed to update category"),
    );
  }

  return response.json() as Promise<Category>;
}

export async function deleteCategory(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/api/categories/${id}`, {
    method: "DELETE",
    headers: await getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error(
      await getErrorMessage(response, "Failed to delete category"),
    );
  }
}
