export type ApiOk<T> = { ok: true; data: T };
export type ApiErr = { ok: false; error: string; fieldErrors?: Record<string, string> };
export type ApiResponse<T> = ApiOk<T> | ApiErr;

async function parseJsonSafe(res: Response): Promise<any> {
  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return { ok: false, error: text };
  }
}

export async function apiPost<T>(path: string, body: unknown): Promise<ApiResponse<T>> {
  const res = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(body),
  });

  const payload = await parseJsonSafe(res);

  if (!res.ok) {
    if (payload && typeof payload === 'object' && 'error' in payload) return payload as ApiErr;
    return { ok: false, error: `Request failed (${res.status})` };
  }

  if (payload && typeof payload === 'object' && 'ok' in payload) return payload as ApiResponse<T>;
  return { ok: true, data: payload as T };
}

export async function apiPut<T>(path: string, body: unknown): Promise<ApiResponse<T>> {
  const res = await fetch(path, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(body),
  });

  const payload = await parseJsonSafe(res);

  if (!res.ok) {
    if (payload && typeof payload === 'object' && 'error' in payload) return payload as ApiErr;
    return { ok: false, error: `Request failed (${res.status})` };
  }

  if (payload && typeof payload === 'object' && 'ok' in payload) return payload as ApiResponse<T>;
  return { ok: true, data: payload as T };
}

export async function apiGet<T>(path: string): Promise<ApiResponse<T>> {
  const res = await fetch(path, {
    method: 'GET',
    credentials: 'include',
  });

  const payload = await parseJsonSafe(res);

  if (!res.ok) {
    if (payload && typeof payload === 'object' && 'error' in payload) return payload as ApiErr;
    return { ok: false, error: `Request failed (${res.status})` };
  }

  if (payload && typeof payload === 'object' && 'ok' in payload) return payload as ApiResponse<T>;
  return { ok: true, data: payload as T };
}

