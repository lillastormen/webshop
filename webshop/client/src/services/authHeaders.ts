import { supabase } from "./supabase";

export async function getAuthHeaders(): Promise<Record<string, string>> {
    const { data, error } = await supabase.auth.getSession();

    if (error) throw error;

    if (!data.session) {
        throw new Error('You must be logged in');
    }

    return {
        Authorization: `Bearer ${data.session.access_token}`
    }
}