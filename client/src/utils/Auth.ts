import type { UserCredentials } from "../interfaces/UserData";

export interface AuthUser {
  _id: string;
  email: string;
}

export class AuthApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "AuthApiError";
    this.status = status;
  }
}

const AUTH_BASE_URL = "https://se-register-api.en.tripleten-services.com/v1";

async function authRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${AUTH_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    let message = getErrorMessage(path, response.status);

    try {
      const error = (await response.json()) as {
        error?: string;
        message?: string;
      };
      message = error.error || error.message || message;
    } catch {
    
    }

    throw new AuthApiError(response.status, message);
  }

  return (await response.json()) as T;
}

function getErrorMessage(path: string, status: number): string {
  if (path === "/signup" && status === 400) {
    return "Uno de los campos se rellenó de forma incorrecta.";
  }
  if (path === "/signin" && status === 400) {
    return "No se ha proporcionado uno o más campos.";
  }
  if (path === "/signin" && status === 401) {
    return "No se ha encontrado al usuario con el correo electrónico especificado.";
  }
  if (path === "/users/me" && status === 400) {
    return "Token no proporcionado o proporcionado en el formato incorrecto.";
  }
  if (path === "/users/me" && status === 401) {
    return "El token provisto es inválido.";
  }
  return `Error: ${status}`;
}

export async function getCurrentUser(token: string): Promise<AuthUser> {
  return validateToken(token);
}

export async function signin(
  credentials: UserCredentials
): Promise<{ token: string }> {
  return authRequest<{ token: string }>("/signin", {
    method: "POST",
    body: JSON.stringify(credentials),
  });
}

export async function signup(credentials: UserCredentials): Promise<AuthUser> {
  const { data } = await authRequest<{ data: AuthUser }>("/signup", {
    method: "POST",
    body: JSON.stringify(credentials),
  });
  return data;
}

export async function validateToken(token: string): Promise<AuthUser> {
  const { data } = await authRequest<{ data: AuthUser }>("/users/me", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  return data;
}
