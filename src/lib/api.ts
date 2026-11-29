export const API_URL = 'https://lhr.life';

const TOKEN_KEY = 'lhr_token';
const USER_KEY = 'lhr_user';

export interface AuthUser {
  id: string;
  nome: string;
}

export interface Item {
  id: string;
  titulo: string;
  descricao: string;
  status: string;
}

export interface ItemsResponse {
  total: number;
  itens: Item[];
}

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
    this.name = 'ApiError';
  }
}

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function getStoredUser(): AuthUser | null {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

function setSession(token: string, usuario: AuthUser) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(usuario));
}

function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  const isJson = (res.headers.get('content-type') || '').includes('application/json');
  const body = isJson ? await res.json().catch(() => ({})) : {};

  if (!res.ok) {
    const message =
      body.mensagem ||
      body.mensage ||
      body.message ||
      body.error ||
      (typeof body === 'string' ? body : '') ||
      `Erro ${res.status}`;
    throw new ApiError(res.status, message);
  }
  return body as T;
}

export const authApi = {
  register(nome: string, email: string, senha: string) {
    return request<{ mensagem: string; id: string }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ nome, email, senha }),
    });
  },

  async login(email: string, senha: string): Promise<{ token: string; usuario: AuthUser }> {
    const data = await request<{ token: string; usuario: AuthUser }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, senha }),
    });
    setSession(data.token, data.usuario);
    return data;
  },

  logout() {
    clearSession();
  },
};

export const uploadApi = {
  async upload(file: File): Promise<string> {
    const token = getToken();
    const formData = new FormData();
    formData.append('arquivo', file);

    const headers: Record<string, string> = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const res = await fetch(`${API_URL}/api/upload`, {
      method: 'POST',
      headers,
      body: formData,
    });

    const isJson = (res.headers.get('content-type') || '').includes('application/json');
    const body = isJson ? await res.json().catch(() => ({})) : {};

    if (!res.ok) {
      const message =
        body.mensagem ||
        body.mensage ||
        body.message ||
        body.error ||
        (typeof body === 'string' ? body : '') ||
        `Erro ${res.status}`;
      throw new ApiError(res.status, message);
    }
    return body.url as string;
  },
};

export const itemsApi = {
  list() {
    return request<ItemsResponse>('/api/items', { method: 'GET' });
  },

  create(titulo: string, descricao: string, status: string) {
    return request<Item>('/api/items', {
      method: 'POST',
      body: JSON.stringify({ titulo, descricao, status }),
    });
  },

  update(id: string, fields: Partial<Pick<Item, 'titulo' | 'descricao' | 'status'>>) {
    return request<Item>(`/api/items/${id}`, {
      method: 'PUT',
      body: JSON.stringify(fields),
    });
  },

  remove(id: string) {
    return request<{ mensagem?: string }>(`/api/items/${id}`, {
      method: 'DELETE',
    });
  },
};
