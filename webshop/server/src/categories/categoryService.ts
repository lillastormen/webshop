import { asyncWrapProviders } from "node:async_hooks";
import { supabase } from "../db/supabase.js";
import { type 
    Category,
    CreateCategoryInput,
    UpdateCateogryInput
} from "./types.js";

const categorySelect = `
    id,
    name
`;

export async function getCategoryById(id: number):
    Promise<Category | null> {
        const { data, error } = await supabase
        .from('categories')
        .select(categorySelect)
        .eq('id', id)
        .maybeSingle();

        if (error) {
            throw error;
        }

        return data;
}

export async function getCategories(): Promise<Category[]> {
    const { data, error } = await supabase
    .from('categories')
    .select(categorySelect);

    if (error) {
        throw error;
    }

    return data;
}

export async function createCategory(category: CreateCategoryInput): Promise<Category> {
    const { data, error } = await supabase
    .from('categories')
    .insert({
        name: category.name
    })
    .select(categorySelect)
    .single();

    if (error) {
        throw error;
    }

    return data;
}

export async function updateCategory(id: number, updateInput: UpdateCateogryInput): Promise<Category | null> {
    const { data, error } = await supabase
    .from('categories')
    .update({ name: updateInput.name})
    .eq('id', id)
    .select(categorySelect)
    .single();

    if (error) {
        throw error
    }

    return data;
}

export async function deleteCategory(id: number): Promise<void> {
    const { error } = await supabase
    .from('categories')
    .delete()
    .eq('id', id);

    if (error) {
        throw error;
    }
}
