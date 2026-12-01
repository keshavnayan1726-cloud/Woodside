import type { BootstrapPayload, BrandProfile, InquiryRecord, InstagramPost, OwnerUpdate, Product, Project, UploadedAsset } from '../types';
import { normalizePayload, staticStore } from './staticStore';

const TOKEN_KEY = 'woodside_owner_token';
let staticMode = false;

export function isStaticCloudMode(): boolean {
  return staticMode;
}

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

async function request<T>(url: string, options: RequestInit = {}, staticHandler?: () => Promise<T> | T): Promise<T> {
  if (staticMode && staticHandler) {
    return await staticHandler();
  }

  const token = getOwnerToken();
  const headers = new Headers(options.headers || {});
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  if (!(options.body instanceof FormData) && options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  try {
    const res = await fetch(url, { ...options, headers });
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json') && (res.status === 404 || res.status === 405)) {
      if (staticHandler) {
        staticMode = true;
        return await staticHandler();
      }
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `Request failed (${res.status})`);
    }
    return data as T;
  } catch (err) {
    if (err instanceof TypeError && staticHandler) {
      staticMode = true;
      return await staticHandler();
    }
    throw err;
  }
}

export const api = {
  bootstrap: async () => {
    const payload = await request<BootstrapPayload>('/api/bootstrap', {}, () => staticStore.bootstrap());
    return normalizePayload(payload);
  },
  submitInquiry: (payload: Record<string, unknown>) =>
    request<{ ok: boolean; inquiryId: number; message: string }>(
      '/api/inquiries',
      { method: 'POST', body: JSON.stringify(payload) },
      () => staticStore.submitInquiry(payload)
    ),
  subscribeNewsletter: (email: string) =>
    request<{ ok: boolean; message: string }>(
      '/api/newsletter',
      { method: 'POST', body: JSON.stringify({ email }) },
      () => staticStore.subscribeNewsletter(email)
    ),
  ownerLogin: (passcode: string) =>
    request<{ ok: boolean; token: string }>(
      '/api/owner/login',
      { method: 'POST', body: JSON.stringify({ passcode }) },
      () => staticStore.ownerLogin(passcode)
    ),
  ownerSession: () =>
    request<{ authenticated: boolean }>(
      '/api/owner/session',
      {},
      () => ({ authenticated: getOwnerToken() === 'static-owner-session' })
    ),
  changePasscode: (newPasscode: string) =>
    request<{ ok: boolean; message: string }>(
      '/api/owner/passcode',
      { method: 'POST', body: JSON.stringify({ newPasscode }) },
      () => staticStore.changePasscode(newPasscode)
    ),
  uploadMedia: (file: File, section: string, caption = '') => {
    const fd = new FormData();
    fd.append('file', file);
    fd.append('section', section);
    fd.append('caption', caption);
    return request<{ ok: boolean; asset: UploadedAsset }>(
      '/api/owner/upload',
      { method: 'POST', body: fd },
      () => staticStore.uploadMedia(file, section, caption)
    );
  },
  deleteAsset: (id: number) =>
    request<{ ok: boolean }>(`/api/owner/uploads/${id}`, { method: 'DELETE' }, () => staticStore.deleteAsset(id)),
  updateBrandProfile: (updates: Partial<BrandProfile>) =>
    request<{ ok: boolean; brandProfile: BrandProfile }>(
      '/api/owner/brand-profile',
      { method: 'PUT', body: JSON.stringify(updates) },
      () => staticStore.updateBrandProfile(updates)
    ),
  addProduct: (payload: Record<string, unknown>) =>
    request<{ ok: boolean; product: Product }>(
      '/api/owner/products',
      { method: 'POST', body: JSON.stringify(payload) },
      () => staticStore.addProduct(payload)
    ),
  deleteProduct: (id: number) =>
    request<{ ok: boolean }>(`/api/owner/products/${id}`, { method: 'DELETE' }, () => staticStore.deleteProduct(id)),
  addProject: (payload: Record<string, unknown>) =>
    request<{ ok: boolean; project: Project }>(
      '/api/owner/projects',
      { method: 'POST', body: JSON.stringify(payload) },
      () => staticStore.addProject(payload)
    ),
  deleteProject: (id: number) =>
    request<{ ok: boolean }>(`/api/owner/projects/${id}`, { method: 'DELETE' }, () => staticStore.deleteProject(id)),
  addInstagramPost: (payload: Record<string, unknown>) =>
    request<{ ok: boolean; post: InstagramPost }>(
      '/api/owner/instagram',
      { method: 'POST', body: JSON.stringify(payload) },
      () => staticStore.addInstagramPost(payload)
    ),
  deleteInstagramPost: (id: number) =>
    request<{ ok: boolean }>(
      `/api/owner/instagram/${id}`,
      { method: 'DELETE' },
      () => staticStore.deleteInstagramPost(id)
    ),
  addOwnerUpdate: (payload: Record<string, unknown>) =>
    request<{ ok: boolean; update: OwnerUpdate }>(
      '/api/owner/updates',
      { method: 'POST', body: JSON.stringify(payload) },
      () => staticStore.addOwnerUpdate(payload)
    ),
  deleteOwnerUpdate: (id: number) =>
    request<{ ok: boolean }>(
      `/api/owner/updates/${id}`,
      { method: 'DELETE' },
      () => staticStore.deleteOwnerUpdate(id)
    ),
  getInquiries: () =>
    request<{ inquiries: InquiryRecord[] }>('/api/owner/inquiries', {}, () => staticStore.getInquiries()),
  updateInquiryStatus: (id: number, status: string) =>
    request<{ ok: boolean }>(
      `/api/owner/inquiries/${id}`,
      { method: 'PATCH', body: JSON.stringify({ status }) },
      () => staticStore.updateInquiryStatus(id, status)
    ),
};
