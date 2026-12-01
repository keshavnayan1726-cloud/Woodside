import type { BootstrapPayload, BrandProfile, InquiryRecord, InstagramPost, OwnerUpdate, Product, Project, UploadedAsset } from '../types';

const TOKEN_KEY = 'woodside_owner_token';

export function getOwnerToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setOwnerToken(token: string | null) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  const token = getOwnerToken();
  const headers = new Headers(options.headers || {});
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  if (!(options.body instanceof FormData) && options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const res = await fetch(url, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data as T;
}

export const api = {
  bootstrap: () => request<BootstrapPayload>('/api/bootstrap'),
  submitInquiry: (payload: Record<string, unknown>) =>
    request<{ ok: boolean; inquiryId: number; message: string }>('/api/inquiries', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  subscribeNewsletter: (email: string) =>
    request<{ ok: boolean; message: string }>('/api/newsletter', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),
  ownerLogin: (passcode: string) =>
    request<{ ok: boolean; token: string }>('/api/owner/login', {
      method: 'POST',
      body: JSON.stringify({ passcode }),
    }),
  ownerSession: () => request<{ authenticated: boolean }>('/api/owner/session'),
  changePasscode: (newPasscode: string) =>
    request<{ ok: boolean; message: string }>('/api/owner/passcode', {
      method: 'POST',
      body: JSON.stringify({ newPasscode }),
    }),
  uploadMedia: (file: File, section: string, caption = '') => {
    const fd = new FormData();
    fd.append('file', file);
    fd.append('section', section);
    fd.append('caption', caption);
    return request<{ ok: boolean; asset: UploadedAsset }>('/api/owner/upload', {
      method: 'POST',
      body: fd,
    });
  },
  deleteAsset: (id: number) => request<{ ok: boolean }>(`/api/owner/uploads/${id}`, { method: 'DELETE' }),
  updateBrandProfile: (updates: Partial<BrandProfile>) =>
    request<{ ok: boolean; brandProfile: BrandProfile }>('/api/owner/brand-profile', {
      method: 'PUT',
      body: JSON.stringify(updates),
    }),
  addProduct: (payload: Record<string, unknown>) =>
    request<{ ok: boolean; product: Product }>('/api/owner/products', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  deleteProduct: (id: number) => request<{ ok: boolean }>(`/api/owner/products/${id}`, { method: 'DELETE' }),
  addProject: (payload: Record<string, unknown>) =>
    request<{ ok: boolean; project: Project }>('/api/owner/projects', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  deleteProject: (id: number) => request<{ ok: boolean }>(`/api/owner/projects/${id}`, { method: 'DELETE' }),
  addInstagramPost: (payload: Record<string, unknown>) =>
    request<{ ok: boolean; post: InstagramPost }>('/api/owner/instagram', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  deleteInstagramPost: (id: number) => request<{ ok: boolean }>(`/api/owner/instagram/${id}`, { method: 'DELETE' }),
  addOwnerUpdate: (payload: Record<string, unknown>) =>
    request<{ ok: boolean; update: OwnerUpdate }>('/api/owner/updates', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  deleteOwnerUpdate: (id: number) => request<{ ok: boolean }>(`/api/owner/updates/${id}`, { method: 'DELETE' }),
  getInquiries: () => request<{ inquiries: InquiryRecord[] }>('/api/owner/inquiries'),
  updateInquiryStatus: (id: number, status: string) =>
    request<{ ok: boolean }>(`/api/owner/inquiries/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
};
