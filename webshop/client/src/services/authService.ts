import { getErrorMessage } from "./getErrorMessage";

const API_URL = import.meta.env.VITE_API_URL;

export class InvalidCredentialsError extends Error {}

export async function login(email: string, password: string): Promise<void> {
  const response = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (response.status === 401) {
    throw new InvalidCredentialsError(
      await getErrorMessage(response, "Invalid login credentials"),
    );
  }

  if (!response.ok) {
    throw new Error("Login failed");
  }
}

export async function logout(): Promise<void> {
  await fetch(`${API_URL}/api/auth/logout`, {
    method: "POST",
    credentials: "include",
  });
}

export async function checkLoggedIn(): Promise<boolean> {
  try {
    const response = await fetch(`${API_URL}/api/auth/checkLoggedIn`, {
      credentials: "include",
    });

    return response.ok;
  } catch {
    return false;
  }
}
