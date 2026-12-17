const fs = require('fs');
const path = require('path');

const DEFAULT_DATA = {
  subscribers: [],
  articleViews: {}
};

function getLocalStorePath() {
  const isVercel = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
  if (isVercel) {
    return '/tmp/take2-store.json';
  }
  return path.join(process.cwd(), 'data', 'take2-store.json');
}

function readLocalStore() {
  const filePath = getLocalStorePath();
  try {
    if (!fs.existsSync(filePath)) {
      return { subscribers: [], articleViews: {} };
    }
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      subscribers: Array.isArray(parsed.subscribers) ? parsed.subscribers : [],
      articleViews: parsed.articleViews && typeof parsed.articleViews === 'object' ? parsed.articleViews : {}
    };
  } catch {
    return { subscribers: [], articleViews: {} };
  }
}

function writeLocalStore(data) {
  const filePath = getLocalStorePath();
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const tmpPath = `${filePath}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmpPath, filePath);
}

async function kvFetch(commandPath, method = 'GET', body = null) {
  const baseUrl = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!baseUrl || !token) return null;

  const res = await fetch(`${baseUrl.replace(/\/$/, '')}${commandPath}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: body ? JSON.stringify(body) : undefined
  });
  if (!res.ok) {
    throw new Error(`KV request failed (${res.status})`);
  }
  return res.json();
}

async function addSubscriber({ name, email, edition, source }) {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const cleanName = String(name || '').trim().slice(0, 120);
  const cleanEdition = String(edition || 'english').trim().slice(0, 40);
  const cleanSource = String(source || 'website').trim().slice(0, 80);

  const hasKv = Boolean(
    (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL) &&
    (process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN)
  );

  if (hasKv) {
    const key = `take2:sub:${normalizedEmail}`;
    const existing = await kvFetch(`/get/${encodeURIComponent(key)}`);
    if (existing && existing.result) {
      return { status: 'already_subscribed', email: normalizedEmail };
    }
    const record = {
      name: cleanName,
      email: normalizedEmail,
      edition: cleanEdition,
      source: cleanSource,
      subscribedAt: new Date().toISOString()
    };
    await kvFetch(`/set/${encodeURIComponent(key)}`, 'POST', record);
    await kvFetch('/sadd/take2:subscribers', 'POST', [normalizedEmail]);
    return { status: 'subscribed', email: normalizedEmail, record };
  }

  const store = readLocalStore();
  const existing = store.subscribers.find(s => s.email === normalizedEmail);
  if (existing) {
    return {
      status: 'already_subscribed',
      email: normalizedEmail,
      totalSubscribers: store.subscribers.length
    };
  }

  const record = {
    id: `sub_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name: cleanName,
    email: normalizedEmail,
    edition: cleanEdition,
    source: cleanSource,
    subscribedAt: new Date().toISOString()
  };
  store.subscribers.push(record);
  writeLocalStore(store);

  return {
    status: 'subscribed',
    email: normalizedEmail,
    totalSubscribers: store.subscribers.length,
    record
  };
}

async function getArticleViews(slug) {
  const cleanSlug = String(slug || '').trim().toLowerCase().replace(/[^a-z0-9-_]/g, '');
  if (!cleanSlug) return 0;

  const hasKv = Boolean(
    (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL) &&
    (process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN)
  );

  if (hasKv) {
    const data = await kvFetch(`/get/${encodeURIComponent(`take2:views:${cleanSlug}`)}`);
    return Number(data && data.result ? data.result : 0) || 0;
  }

  const store = readLocalStore();
  const entry = store.articleViews[cleanSlug];
  return entry ? Number(entry.views || 0) : 0;
}

async function incrementArticleViews(slug) {
  const cleanSlug = String(slug || '').trim().toLowerCase().replace(/[^a-z0-9-_]/g, '');
  if (!cleanSlug) return 0;

  const hasKv = Boolean(
    (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL) &&
    (process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN)
  );

  if (hasKv) {
    const data = await kvFetch(`/incr/${encodeURIComponent(`take2:views:${cleanSlug}`)}`, 'POST');
    return Number(data && data.result ? data.result : 1) || 1;
  }

  const store = readLocalStore();
  const prev = store.articleViews[cleanSlug] ? Number(store.articleViews[cleanSlug].views || 0) : 0;
  const next = prev + 1;
  store.articleViews[cleanSlug] = {
    views: next,
    lastViewedAt: new Date().toISOString()
  };
  writeLocalStore(store);
  return next;
}

module.exports = {
  addSubscriber,
  getArticleViews,
  incrementArticleViews
};
