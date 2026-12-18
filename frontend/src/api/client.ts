import type {
  AuthResponse,
  LoginPayload,
  RegisterPayload,
  RoleAccessResponse,
  User,
  UserRole,
} from "../types/auth";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {},
  token?: string | null,
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> | undefined),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let detail = "Ocurrió un error al procesar la solicitud.";
    try {
      const data = await response.json();
      if (typeof data?.detail === "string") {
        detail = data.detail;
      } else if (Array.isArray(data?.detail) && data.detail[0]?.msg) {
        detail = data.detail[0].msg;
      }
    } catch {
      // ignore non-JSON error body
    }
    throw new ApiError(detail, response.status);
  }

  return response.json() as Promise<T>;
}

export const authApi = {
  register: (payload: RegisterPayload) =>
    request<AuthResponse>("/api/v1/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  login: (payload: LoginPayload) =>
    request<AuthResponse>("/api/v1/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  me: (token: string) => request<User>("/api/v1/auth/me", {}, token),

  listUsers: (token: string) => request<User[]>("/api/v1/users", {}, token),

  updateUserRole: (token: string, userId: number, role: UserRole) =>
    request<User>(
      `/api/v1/users/${userId}/role`,
      {
        method: "PATCH",
        body: JSON.stringify({ role }),
      },
      token,
    ),

  checkRoleArea: (token: string, area: UserRole) =>
    request<RoleAccessResponse>(`/api/v1/roles/${area}`, {}, token),
};
