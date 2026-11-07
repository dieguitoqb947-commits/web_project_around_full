import type { UserCredentials } from "../interfaces/UserData";
import type { Person, AuthErrorBody } from "../types/types";
import type { SigninData } from "../types/types";
import type { ApiResponse } from "../types/types";
import type { SignupData } from "../types/types";

export class AuthApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "AuthApiError";
    this.status = status;
  }
}

const AUTH_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

async function authRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const url = `${AUTH_BASE_URL.replace(/\/$/, '')}${path}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });
  if(!response.ok){
     const body = (await response.json().catch(() => null)) as AuthErrorBody | null;

     let message  = body?.message; 

     if(typeof body?.error === "string"){
      message = body.error;

     }else if(body?.error && typeof body.error === "object"){
      message = body.error.message ?? message;
     }
     throw new AuthApiError(response.status,
      message || `Error ${response.status}`);
  }
    
  return (await response.json()) as T;
}


export async function getCurrentUser(token: string): Promise<Person> {
  return validateToken(token);
}

export async function signin(
  credentials: UserCredentials
): Promise<{ token: string; user: Person }> {
    const response = await authRequest<ApiResponse<SigninData>>("/signin", {
      method: "POST",
      body: JSON.stringify(credentials),
    });
    return { token: response.data.token, user: response.data.user };
}

export async function signup(credentials: UserCredentials): Promise<Person> {
  const response = await authRequest<ApiResponse<SignupData>>("/signup", {
    method: "POST",
    body: JSON.stringify(credentials),
  });
 
  return response.data;
}

export async function validateToken(token: string): Promise<Person> {
  const response = await authRequest<ApiResponse<Person>>("/users/me", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
 
  return response.data;
}
