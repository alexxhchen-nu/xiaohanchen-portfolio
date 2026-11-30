interface R2ObjectBody {
  body: ReadableStream;
  httpMetadata?: { contentType?: string };
  text(): Promise<string>;
}

interface R2Bucket {
  get(key: string): Promise<R2ObjectBody | null>;
  put(
    key: string,
    value: ReadableStream | ArrayBuffer | string,
    options?: { httpMetadata?: { contentType?: string; cacheControl?: string } },
  ): Promise<unknown>;
}

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  MEDIA?: R2Bucket;
  STUDIO_TOKEN?: string;
  R2_PUBLIC_BASE_URL?: string;
}

const CONTENT_KEY = 'portfolio/content.json';
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
const ALLOWED_MIME: Record<string, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/avif': 'avif',
  'image/gif': 'gif',
};

function json(data: unknown, status = 200, extraHeaders: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      ...extraHeaders,
    },
  });
}

function isAuthorized(request: Request, env: Env): boolean {
  // 1) Cloudflare Access authenticated session header (zero-config when Access is enabled on /api/* & /#/studio)
  const accessEmail = request.headers.get('cf-access-authenticated-user-email');
  if (accessEmail && accessEmail.includes('@')) return true;

  // 2) Fallback bearer / studio token secret
  const secret = env.STUDIO_TOKEN?.trim();
  if (!secret) return false;
  const provided = request.headers.get('x-studio-token')?.trim();
  return Boolean(provided && provided === secret);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;

    // Public read of live portfolio content from R2
    if (pathname === '/api/content' && request.method === 'GET') {
      if (!env.MEDIA) {
        return json({ initialized: false, reason: 'R2 binding not configured' }, 200, {
          'cache-control': 'no-store',
        });
      }
      const obj = await env.MEDIA.get(CONTENT_KEY);
      if (!obj) {
        return json({ initialized: false }, 200, { 'cache-control': 'public, max-age=30' });
      }
      const raw = await obj.text();
      return new Response(raw, {
        status: 200,
        headers: {
          'content-type': 'application/json; charset=utf-8',
          'cache-control': 'public, max-age=30, stale-while-revalidate=300',
        },
      });
    }

    // Authenticated publish of edited content JSON to R2
    if (pathname === '/api/content' && request.method === 'PUT') {
      if (!isAuthorized(request, env)) {
        return json({ error: 'Unauthorized. Provide X-Studio-Token or sign in via Cloudflare Access.' }, 401);
      }
      if (!env.MEDIA) {
        return json({ error: 'R2 bucket binding MEDIA is not configured in wrangler.toml.' }, 500);
      }
      const bodyText = await request.text();
      let parsed: unknown;
      try {
        parsed = JSON.parse(bodyText);
      } catch {
        return json({ error: 'Invalid JSON payload.' }, 400);
      }
      if (!parsed || typeof parsed !== 'object') {
        return json({ error: 'Content payload must be an object.' }, 400);
      }
      await env.MEDIA.put(CONTENT_KEY, JSON.stringify(parsed), {
        httpMetadata: {
          contentType: 'application/json; charset=utf-8',
          cacheControl: 'public, max-age=30',
        },
      });
      return json({ ok: true, updatedAt: new Date().toISOString() });
    }

    // Authenticated image upload directly to Cloudflare R2
    if (pathname === '/api/upload' && request.method === 'POST') {
      if (!isAuthorized(request, env)) {
        return json({ error: 'Unauthorized. Provide X-Studio-Token or sign in via Cloudflare Access.' }, 401);
      }
      if (!env.MEDIA) {
        return json({ error: 'R2 bucket binding MEDIA is not configured in wrangler.toml.' }, 500);
      }
      const form = await request.formData();
      const file = form.get('file');
      if (!(file instanceof File)) {
        return json({ error: 'Missing file field in multipart form data.' }, 400);
      }
      const ext = ALLOWED_MIME[file.type];
      if (!ext) {
        return json({ error: `Unsupported image type: ${file.type}` }, 415);
      }
      if (file.size > MAX_UPLOAD_BYTES) {
        return json({ error: 'Image exceeds 10 MB limit.' }, 413);
      }
      const slug = (file.name || 'cover')
        .replace(/\.[^.]+$/, '')
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 40) || 'cover';
      const key = `media/${Date.now()}-${slug}.${ext}`;
      const buf = await file.arrayBuffer();
      await env.MEDIA.put(key, buf, {
        httpMetadata: {
          contentType: file.type,
          cacheControl: 'public, max-age=31536000, immutable',
        },
      });
      const base = env.R2_PUBLIC_BASE_URL?.replace(/\/+$/, '');
      const publicUrl = base ? `${base}/${key}` : `/${key}`;
      return json({ ok: true, key, url: publicUrl });
    }

    // Public media proxy from R2 when serving under /media/*
    if (pathname.startsWith('/media/') && request.method === 'GET') {
      if (!env.MEDIA) return new Response('Not Found', { status: 404 });
      const key = pathname.slice(1);
      const obj = await env.MEDIA.get(key);
      if (!obj) return new Response('Not Found', { status: 404 });
      return new Response(obj.body, {
        status: 200,
        headers: {
          'content-type': obj.httpMetadata?.contentType ?? 'application/octet-stream',
          'cache-control': 'public, max-age=31536000, immutable',
        },
      });
    }

    // Fallback to static portfolio assets
    return env.ASSETS.fetch(request);
  },
};
