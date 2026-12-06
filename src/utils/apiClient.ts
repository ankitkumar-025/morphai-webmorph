export interface ApiUser {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Analyst' | 'Viewer';
}

export interface ApiHealthResponse {
  status: string;
  service: string;
  database: string;
  usersCount: number;
  geminiIntegrationEnabled: boolean;
  timestamp: string;
}

const TOKEN_STORAGE_KEY = 'morphai_auth_token_v1';

export function getStoredToken(): string | null {
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token: string | null): void {
  try {
    if (token) {
      window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage issues
  }
}

async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  const token = getStoredToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> | undefined),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(url, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error || `Request failed (${res.status})`);
  }
  return data as T;
}

export const apiClient = {
  health: () => request<ApiHealthResponse>('/api/health'),

  login: (email: string, password: string) =>
    request<{ token: string; user: ApiUser }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  register: (name: string, email: string, password: string, role: ApiUser['role']) =>
    request<{ token: string; user: ApiUser }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password, role }),
    }),

  me: () => request<{ user: ApiUser }>('/api/auth/me'),

  analyzeIntent: (command: string) =>
    request<{
      category: string;
      confidence: number;
      urgency: string;
      primaryTask: string;
      providerName: string;
    }>('/api/intent/analyze', {
      method: 'POST',
      body: JSON.stringify({ command }),
    }),

  getPreferences: () => request<{ preferences: unknown }>('/api/preferences'),

  savePreferences: (preferences: unknown) =>
    request<{ ok: boolean }>('/api/preferences', {
      method: 'PUT',
      body: JSON.stringify({ preferences }),
    }),

  getWorkspaces: () => request<{ workspaces: unknown[] }>('/api/workspaces'),

  saveWorkspace: (workspace: unknown) =>
    request<{ workspaces: unknown[] }>('/api/workspaces', {
      method: 'POST',
      body: JSON.stringify({ workspace }),
    }),

  getHistory: () => request<{ history: unknown[] }>('/api/history'),

  saveHistoryEntry: (entry: unknown) =>
    request<{ history: unknown[] }>('/api/history', {
      method: 'POST',
      body: JSON.stringify({ entry }),
    }),
};
