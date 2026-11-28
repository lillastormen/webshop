import { useEffect, useState, useCallback } from "react";
import type { Category } from "../types/Category";
import { getCategories } from "../services/categoryService";

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadCategories = useCallback(async () => {
    try {
      const data = await getCategories();
      setCategories(data);
      setError(null);
    } catch (error) {
      console.error("Failed to load categories: ", error);
      setError("Could not load categories");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadCategories();
  }, [loadCategories]);

  return { categories, loading, error, setError, loadCategories };
}
