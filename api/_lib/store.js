const fs = require('fs');
const path = require('path');

const COLLECTIONS = {
  english_notes_perspectives: {
    id: 'english_notes_perspectives',
    label: 'English – Notes & Perspectives',
    language: 'en'
  },
  marathi_notes_perspectives: {
    id: 'marathi_notes_perspectives',
    label: 'मराठी – Notes & Perspectives',
    language: 'mr'
  },
  viskatlele_savartana: {
    id: 'viskatlele_savartana',
    label: 'विस्कटलेलं सावरताना',
    language: 'mr'
  }
};

const STORAGE_BUCKET = 'take2-media';
const VIEW_DEDUP_WINDOW_MS = 30 * 60 * 1000; // 30 minutes
const ALLOWED_MIME = new Set([
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
  'image/gif',
  'application/pdf'
]);

function getSupabaseConfig() {
  const url = String(process.env.SUPABASE_URL || '').trim().replace(/\/+$/, '');
  const key = String(process.env.SUPABASE_SECRET_KEY || '').trim();
  if (!url || !key) return null;
  return { url, key };
}

function supabaseHeaders(key, extra = {}) {
  const headers = { apikey: key, ...extra };
  // Legacy Supabase JWT keys (service_role) require Authorization: Bearer <jwt>.
  // New opaque sb_secret_... / sb_publishable_... keys must NOT be sent as Bearer JWTs.
  if (key && key.startsWith('eyJ')) {
    headers.Authorization = `Bearer ${key}`;
  }
  return headers;
}

async function sbFetch(pathname, options = {}) {
  const cfg = getSupabaseConfig();
  if (!cfg) throw new Error('Supabase is not configured.');
  const res = await fetch(`${cfg.url}${pathname}`, {
    ...options,
    headers: supabaseHeaders(cfg.key, options.headers || {})
  });
  return res;
}

async function sbError(label, res) {
  let detail = '';
  try { detail = (await res.text()).slice(0, 300); } catch {}
  return new Error(`${label} (${res.status}): ${detail}`);
}

function mapArticleFromRow(row) {
  if (!row) return null;
  const col = COLLECTIONS[row.collection] ? row.collection : 'english_notes_perspectives';
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle || '',
    collection: col,
    type: row.type === 'newsletter' ? 'newsletter' : 'article',
    issueNumber: row.issue_number || '',
    author: row.author || 'Prachiti',
    language: COLLECTIONS[col].language,
    category: row.category || '',
    status: ['draft', 'published', 'archived'].includes(row.status) ? row.status : 'draft',
    publishedAt: row.published_at || '',
    url: row.url || `article.html?slug=${encodeURIComponent(row.slug)}`,
    pdfUrl: row.pdf_url || '',
    coverImageUrl: row.cover_image_url || '',
    builtin: Boolean(row.builtin),
    excerpt: row.excerpt || '',
    contentHtml: row.content_html || '',
    createdAt: row.created_at || '',
    updatedAt: row.updated_at || ''
  };
}

function sanitizeFilename(name) {
  const base = path.basename(String(name || 'file'));
  return base.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 100) || 'file';
}

function isBotUserAgent(ua) {
  if (!ua) return false;
  return /bot|crawler|spider|slurp|headless|lighthouse|curl|wget|python-requests/i.test(String(ua));
}

function slugify(title) {
  return String(title || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 80) || `article-${Date.now()}`;
}

function clampInt(val, min, max) {
  const n = Number(val);
  if (!Number.isFinite(n)) return min;
  return Math.max(min, Math.min(max, Math.round(n)));
}

function resolveCollection(collection, language) {
  if (collection === 'english_notes') return 'english_notes_perspectives';
  if (collection === 'marathi_notes') return 'marathi_notes_perspectives';
  if (COLLECTIONS[collection]) return collection;
  return language === 'mr' ? 'marathi_notes_perspectives' : 'english_notes_perspectives';
}

// ============================================================================
// LOCAL JSON FALLBACK (used ONLY when SUPABASE_URL / SUPABASE_SECRET_KEY unset)
// ============================================================================
function getLocalStorePath() {
  const isVercel = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
  return isVercel ? '/tmp/take2-store.json' : path.join(process.cwd(), 'data', 'take2-store.json');
}

function seedArticles() {
  return [
    {
      id: 'art_oct_en', slug: 'october-2026-english',
      title: 'October at Take 2 | A Few Beginnings', subtitle: 'October 2026 English Newsletter',
      collection: 'english_notes_perspectives', type: 'newsletter', issueNumber: '', author: 'Prachiti',
      language: 'en', category: 'English Newsletter', status: 'published', publishedAt: '2026-10-15',
      url: 'assets/newsletter-october-2026-english.pdf', pdfUrl: 'assets/newsletter-october-2026-english.pdf',
      coverImageUrl: '', builtin: true,
      excerpt: 'The birth of Take 2 Collective, October Brain Health workshops, and the launch of Movement Lab.',
      contentHtml: '', createdAt: '2026-10-15T00:00:00.000Z', updatedAt: '2026-10-15T00:00:00.000Z'
    },
    {
      id: 'art_myth_20s', slug: 'myth-20s',
      title: 'The Myth of Having It All Figured Out in Your 20s: A Lifespan Perspective', subtitle: 'Thoughts of the Therapist',
      collection: 'english_notes_perspectives', type: 'article', issueNumber: '', author: 'Prachiti',
      language: 'en', category: 'Thoughts of the Therapist', status: 'published', publishedAt: '2026-09-20',
      url: 'therapy.html?article=myth-20s', pdfUrl: '', coverImageUrl: '', builtin: true,
      excerpt: 'A lifespan perspective on navigating your twenties without feeling behind.',
      contentHtml: '', createdAt: '2026-09-20T00:00:00.000Z', updatedAt: '2026-09-20T00:00:00.000Z'
    },
    {
      id: 'art_knowing_changing', slug: 'knowing-changing',
      title: "When You Know What Needs to Change, But Can't Seem to Change It!", subtitle: 'Thoughts of the Therapist',
      collection: 'english_notes_perspectives', type: 'article', issueNumber: '', author: 'Prachiti',
      language: 'en', category: 'Thoughts of the Therapist', status: 'published', publishedAt: '2026-09-10',
      url: 'therapy.html?article=knowing-changing', pdfUrl: '', coverImageUrl: '', builtin: true,
      excerpt: 'Exploring the gap between insight and sustainable behavioural change.',
      contentHtml: '', createdAt: '2026-09-10T00:00:00.000Z', updatedAt: '2026-09-10T00:00:00.000Z'
    },
    {
      id: 'art_beyond_okay', slug: 'beyond-being-okay',
      title: 'Beyond Being Okay: What Does It Mean to Flourish?', subtitle: 'Thoughts of the Therapist',
      collection: 'english_notes_perspectives', type: 'article', issueNumber: '', author: 'Prachiti',
      language: 'en', category: 'Thoughts of the Therapist', status: 'published', publishedAt: '2026-09-01',
      url: 'therapy.html?article=beyond-being-okay', pdfUrl: '', coverImageUrl: '', builtin: true,
      excerpt: 'Moving beyond merely coping towards intentional living and wellbeing.',
      contentHtml: '', createdAt: '2026-09-01T00:00:00.000Z', updatedAt: '2026-09-01T00:00:00.000Z'
    },
    {
      id: 'art_oct_mr', slug: 'october-2026-marathi',
      title: 'ऑक्टोबर २०२६ - न्यूजलेटर (मराठी आवृत्ती)', subtitle: 'ऑक्टोबर २०२६ मराठी आवृत्ती',
      collection: 'marathi_notes_perspectives', type: 'newsletter', issueNumber: '', author: 'Prachiti',
      language: 'mr', category: 'Marathi Newsletter', status: 'published', publishedAt: '2026-10-15',
      url: 'assets/newsletter-october-2026-marathi.pdf', pdfUrl: 'assets/newsletter-october-2026-marathi.pdf',
      coverImageUrl: '', builtin: true,
      excerpt: 'Take 2 Collective ची सुरुवात, ऑक्टोबरमधील कार्यशाळा आणि Movement Lab उपक्रमाची झलक.',
      contentHtml: '', createdAt: '2026-10-15T00:00:00.000Z', updatedAt: '2026-10-15T00:00:00.000Z'
    },
    {
      id: 'art_viskatlele_1', slug: 'viskatlele-savartana-1',
      title: 'पुष्प क्र. १ – स्पर्धा परीक्षांच्या शर्यतीत...', subtitle: 'विस्कटलेलं सावरताना मासिक मराठी लेखमाला',
      collection: 'viskatlele_savartana', type: 'article', issueNumber: 'पुष्प क्र. १', author: 'Prachiti',
      language: 'mr', category: 'विस्कटलेलं सावरताना', status: 'published', publishedAt: '2026-10-20',
      url: 'article.html?slug=viskatlele-savartana-1', pdfUrl: '', coverImageUrl: '', builtin: true,
      excerpt: 'विस्कटलेलं सावरताना लेखमालेतील पहिले पुष्प — स्पर्धा परीक्षांच्या प्रवासातील भावनिक आणि मानसिक अनुभव.',
      contentHtml: '<p>विस्कटलेलं सावरताना या मासिक मराठी लेखमालेतील हा पहिला लेख आहे. संपूर्ण मूळ लेख येथे संपादित करून किंवा अपलोड करून प्रकाशित करता येईल.</p>',
      createdAt: '2026-10-20T00:00:00.000Z', updatedAt: '2026-10-20T00:00:00.000Z'
    },
    {
      id: 'art_exhaustion', slug: 'two-kinds-of-exhaustion',
      title: 'Two Kinds of Exhaustion', subtitle: 'Effort vs Overwhelm',
      collection: 'english_notes_perspectives', type: 'article', issueNumber: '', author: 'Prachiti',
      language: 'en', category: 'Notes & Perspectives', status: 'draft', publishedAt: '2026-12-01',
      url: 'articles/two-kinds-of-exhaustion.html', pdfUrl: '', coverImageUrl: '', builtin: true,
      excerpt: 'We often talk about exhaustion as if it is one thing. I’m not sure it is. One comes from effort — the other comes from overwhelm.',
      contentHtml: '', createdAt: '2026-12-01T00:00:00.000Z', updatedAt: '2026-12-01T00:00:00.000Z'
    }
  ];
}

function normalizeLocalArticle(art) {
  const collection = resolveCollection(art.collection, art.language);
  const type = art.type === 'newsletter' || (art.pdfUrl && !art.contentHtml) || String(art.url || '').endsWith('.pdf') ? 'newsletter' : 'article';
  return {
    ...art,
    collection,
    type,
    language: COLLECTIONS[collection].language,
    issueNumber: art.issueNumber || '',
    author: art.author || 'Prachiti',
    pdfUrl: art.pdfUrl || (String(art.url || '').endsWith('.pdf') ? art.url : ''),
    coverImageUrl: art.coverImageUrl || ''
  };
}

function readLocalStore() {
  const filePath = getLocalStorePath();
  try {
    if (!fs.existsSync(filePath)) {
      return { subscribers: [], articleViews: {}, articles: seedArticles(), images: [], analyticsEvents: [] };
    }
    const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    const articles = Array.isArray(parsed.articles) ? parsed.articles.map(normalizeLocalArticle) : seedArticles();
    return {
      subscribers: Array.isArray(parsed.subscribers) ? parsed.subscribers : [],
      articleViews: parsed.articleViews && typeof parsed.articleViews === 'object' ? parsed.articleViews : {},
      articles,
      images: Array.isArray(parsed.images) ? parsed.images : [],
      analyticsEvents: Array.isArray(parsed.analyticsEvents) ? parsed.analyticsEvents : []
    };
  } catch {
    return { subscribers: [], articleViews: {}, articles: seedArticles(), images: [], analyticsEvents: [] };
  }
}

function writeLocalStore(data) {
  const filePath = getLocalStorePath();
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  const tmpPath = `${filePath}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmpPath, filePath);
}

// ============================================================================
// SUBSCRIBERS
// ============================================================================
async function addSubscriber({ name, email, edition, source }) {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const cleanName = String(name || '').trim().slice(0, 120);
  const cleanEdition = ['english', 'marathi', 'both'].includes(String(edition || '').toLowerCase())
    ? String(edition).toLowerCase()
    : 'english';
  const cleanSource = String(source || 'website').trim().slice(0, 80);

  if (getSupabaseConfig()) {
    const id = `sub_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const insertRes = await sbFetch('/rest/v1/subscribers?on_conflict=email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Prefer: 'resolution=ignore-duplicates,return=representation'
      },
      body: JSON.stringify({
        id,
        name: cleanName,
        email: normalizedEmail,
        edition: cleanEdition,
        source: cleanSource,
        subscribed_at: new Date().toISOString()
      })
    });
    if (!insertRes.ok) {
      // Check unique violation (case-insensitive index)
      if (insertRes.status === 409) {
        return { status: 'already_subscribed', email: normalizedEmail };
      }
      throw new Error(`Subscriber write failed (${insertRes.status})`);
    }
    const rows = await insertRes.json();
    const countRes = await sbFetch('/rest/v1/subscribers?select=id', {
      method: 'GET',
      headers: { Prefer: 'count=exact' }
    });
    const contentRange = countRes.headers.get('content-range') || '';
    const total = Number((contentRange.split('/')[1] || 0));
    if (!Array.isArray(rows) || !rows.length) {
      return { status: 'already_subscribed', email: normalizedEmail, totalSubscribers: total };
    }
    return { status: 'subscribed', email: normalizedEmail, totalSubscribers: total, record: rows[0] };
  }

  const store = readLocalStore();
  if (store.subscribers.find(s => String(s.email).toLowerCase() === normalizedEmail)) {
    return { status: 'already_subscribed', email: normalizedEmail, totalSubscribers: store.subscribers.length };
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
  return { status: 'subscribed', email: normalizedEmail, totalSubscribers: store.subscribers.length, record };
}

// ============================================================================
// ARTICLES
// ============================================================================
async function getAllArticles() {
  if (getSupabaseConfig()) {
    const res = await sbFetch('/rest/v1/articles?select=*&order=published_at.desc,created_at.desc');
    if (!res.ok) throw await sbError('Failed to fetch articles', res);
    const rows = await res.json();
    return (Array.isArray(rows) ? rows : []).map(mapArticleFromRow);
  }
  return readLocalStore().articles.sort((a, b) => String(b.publishedAt || '').localeCompare(String(a.publishedAt || '')));
}

async function getPublishedArticles() {
  if (getSupabaseConfig()) {
    const res = await sbFetch('/rest/v1/articles?select=*&status=eq.published&order=published_at.desc,created_at.desc');
    if (!res.ok) throw await sbError('Failed to fetch published articles', res);
    const rows = await res.json();
    return (Array.isArray(rows) ? rows : []).map(mapArticleFromRow);
  }
  return readLocalStore().articles
    .filter(a => a.status === 'published')
    .sort((a, b) => String(b.publishedAt || '').localeCompare(String(a.publishedAt || '')));
}

async function saveArticle(payload) {
  const now = new Date().toISOString();

  if (getSupabaseConfig()) {
    if (payload.id) {
      const existingRes = await sbFetch(`/rest/v1/articles?id=eq.${encodeURIComponent(payload.id)}&select=*`);
      const existingRows = existingRes.ok ? await existingRes.json() : [];
      if (Array.isArray(existingRows) && existingRows.length) {
        const existing = existingRows[0];
        const collection = resolveCollection(payload.collection || existing.collection, payload.language || existing.language);
        const language = COLLECTIONS[collection].language;
        const patch = {
          title: payload.title !== undefined ? String(payload.title).trim() : existing.title,
          subtitle: payload.subtitle !== undefined ? String(payload.subtitle).trim() : existing.subtitle,
          collection,
          type: ['article', 'newsletter'].includes(payload.type) ? payload.type : existing.type,
          issue_number: payload.issueNumber !== undefined ? String(payload.issueNumber).trim() : existing.issue_number,
          author: payload.author !== undefined ? String(payload.author).trim() || 'Prachiti' : existing.author,
          language,
          category: payload.category !== undefined ? String(payload.category).trim() : existing.category,
          status: ['draft', 'published', 'archived'].includes(payload.status) ? payload.status : existing.status,
          published_at: payload.publishedAt || existing.published_at,
          cover_image_url: payload.coverImageUrl !== undefined ? String(payload.coverImageUrl).trim() : existing.cover_image_url,
          pdf_url: payload.pdfUrl !== undefined ? String(payload.pdfUrl).trim() : existing.pdf_url,
          excerpt: payload.excerpt !== undefined ? String(payload.excerpt).trim() : existing.excerpt,
          content_html: payload.contentHtml !== undefined ? String(payload.contentHtml) : existing.content_html,
          updated_at: now
        };
        const updRes = await sbFetch(`/rest/v1/articles?id=eq.${encodeURIComponent(payload.id)}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json', Prefer: 'return=representation' },
          body: JSON.stringify(patch)
        });
        if (!updRes.ok) throw new Error(`Failed to update article (${updRes.status})`);
        const updated = await updRes.json();
        return mapArticleFromRow(updated[0]);
      }
    }

    const collection = resolveCollection(payload.collection, payload.language);
    const language = COLLECTIONS[collection].language;
    const id = payload.id || `art_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    let baseSlug = slugify(payload.slug || payload.title);
    let slug = baseSlug;
    let counter = 2;
    const slugCheckRes = await sbFetch('/rest/v1/articles?select=slug');
    const existingSlugs = new Set((slugCheckRes.ok ? await slugCheckRes.json() : []).map(r => r.slug));
    while (existingSlugs.has(slug)) {
      slug = `${baseSlug}-${counter++}`;
    }

    const row = {
      id,
      slug,
      title: String(payload.title || 'Untitled').trim(),
      subtitle: String(payload.subtitle || '').trim(),
      collection,
      type: payload.type === 'newsletter' ? 'newsletter' : 'article',
      issue_number: String(payload.issueNumber || '').trim(),
      author: String(payload.author || 'Prachiti').trim() || 'Prachiti',
      language,
      category: String(payload.category || COLLECTIONS[collection].label).trim(),
      status: ['draft', 'published', 'archived'].includes(payload.status) ? payload.status : 'draft',
      published_at: payload.publishedAt || now.slice(0, 10),
      url: `article.html?slug=${encodeURIComponent(slug)}`,
      pdf_url: String(payload.pdfUrl || '').trim(),
      cover_image_url: String(payload.coverImageUrl || '').trim(),
      builtin: false,
      excerpt: String(payload.excerpt || '').trim(),
      content_html: String(payload.contentHtml || ''),
      created_at: now,
      updated_at: now
    };

    const insRes = await sbFetch('/rest/v1/articles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Prefer: 'return=representation' },
      body: JSON.stringify(row)
    });
    if (!insRes.ok) throw new Error(`Failed to create article (${insRes.status})`);
    const created = await insRes.json();
    return mapArticleFromRow(created[0]);
  }

  // Local fallback
  const store = readLocalStore();
  const id = payload.id || `art_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const idx = store.articles.findIndex(a => a.id === id);
  if (idx >= 0) {
    const existing = store.articles[idx];
    const collection = resolveCollection(payload.collection || existing.collection, payload.language || existing.language);
    const updated = {
      ...existing,
      title: payload.title !== undefined ? String(payload.title).trim() : existing.title,
      subtitle: payload.subtitle !== undefined ? String(payload.subtitle).trim() : existing.subtitle,
      collection,
      type: ['article', 'newsletter'].includes(payload.type) ? payload.type : existing.type,
      issueNumber: payload.issueNumber !== undefined ? String(payload.issueNumber).trim() : existing.issueNumber,
      author: payload.author !== undefined ? String(payload.author).trim() || 'Prachiti' : existing.author,
      language: COLLECTIONS[collection].language,
      category: payload.category !== undefined ? String(payload.category).trim() : existing.category,
      status: ['draft', 'published', 'archived'].includes(payload.status) ? payload.status : existing.status,
      publishedAt: payload.publishedAt || existing.publishedAt,
      coverImageUrl: payload.coverImageUrl !== undefined ? String(payload.coverImageUrl).trim() : existing.coverImageUrl,
      pdfUrl: payload.pdfUrl !== undefined ? String(payload.pdfUrl).trim() : existing.pdfUrl,
      excerpt: payload.excerpt !== undefined ? String(payload.excerpt).trim() : existing.excerpt,
      contentHtml: payload.contentHtml !== undefined ? String(payload.contentHtml) : existing.contentHtml,
      updatedAt: now
    };
    store.articles[idx] = updated;
    writeLocalStore(store);
    return updated;
  }
  const collection = resolveCollection(payload.collection, payload.language);
  let baseSlug = slugify(payload.slug || payload.title);
  let slug = baseSlug;
  let counter = 2;
  while (store.articles.some(a => a.slug === slug)) slug = `${baseSlug}-${counter++}`;
  const created = {
    id, slug,
    title: String(payload.title || 'Untitled').trim(),
    subtitle: String(payload.subtitle || '').trim(),
    collection,
    type: payload.type === 'newsletter' ? 'newsletter' : 'article',
    issueNumber: String(payload.issueNumber || '').trim(),
    author: String(payload.author || 'Prachiti').trim() || 'Prachiti',
    language: COLLECTIONS[collection].language,
    category: String(payload.category || COLLECTIONS[collection].label).trim(),
    status: ['draft', 'published', 'archived'].includes(payload.status) ? payload.status : 'draft',
    publishedAt: payload.publishedAt || now.slice(0, 10),
    url: `article.html?slug=${encodeURIComponent(slug)}`,
    pdfUrl: String(payload.pdfUrl || '').trim(),
    coverImageUrl: String(payload.coverImageUrl || '').trim(),
    excerpt: String(payload.excerpt || '').trim(),
    contentHtml: String(payload.contentHtml || ''),
    builtin: false,
    createdAt: now,
    updatedAt: now
  };
  store.articles.unshift(created);
  writeLocalStore(store);
  return created;
}

async function deleteArticle(id) {
  if (getSupabaseConfig()) {
    const res = await sbFetch(`/rest/v1/articles?id=eq.${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Prefer: 'return=representation' }
    });
    if (!res.ok) return false;
    const rows = await res.json();
    return Array.isArray(rows) && rows.length > 0;
  }
  const store = readLocalStore();
  const idx = store.articles.findIndex(a => a.id === id);
  if (idx < 0) return false;
  store.articles.splice(idx, 1);
  writeLocalStore(store);
  return true;
}

// ============================================================================
// MEDIA STORAGE (Images & PDFs -> Supabase Storage bucket `take2-media`)
// ============================================================================
async function saveImage({ filename, mimeType, altText, dataUrl, sizeBytes }) {
  const match = /^data:([^;]+);base64,(.+)$/.exec(String(dataUrl || ''));
  if (!match) throw new Error('Invalid file payload.');
  const detectedMime = match[1].toLowerCase();
  const finalMime = ALLOWED_MIME.has(String(mimeType || '').toLowerCase()) ? String(mimeType).toLowerCase() : detectedMime;
  if (!ALLOWED_MIME.has(finalMime)) {
    throw new Error('Unsupported file type.');
  }
  const buffer = Buffer.from(match[2], 'base64');
  if (buffer.length > 8 * 1024 * 1024) {
    throw new Error('File exceeds 8 MB limit.');
  }

  const cfg = getSupabaseConfig();
  if (cfg) {
    const safeName = sanitizeFilename(filename);
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}_${safeName}`;
    const upRes = await sbFetch(`/storage/v1/object/${STORAGE_BUCKET}/${encodeURIComponent(id)}`, {
      method: 'POST',
      headers: {
        'Content-Type': finalMime,
        'x-upsert': 'false'
      },
      body: buffer
    });
    if (!upRes.ok) {
      throw new Error(`Storage upload failed (${upRes.status})`);
    }
    return {
      id,
      filename: safeName,
      mimeType: finalMime,
      altText: String(altText || '').slice(0, 240),
      sizeBytes: buffer.length,
      url: `${cfg.url}/storage/v1/object/public/${STORAGE_BUCKET}/${encodeURIComponent(id)}`,
      createdAt: new Date().toISOString()
    };
  }

  const store = readLocalStore();
  const id = `file_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const record = {
    id,
    filename: sanitizeFilename(filename),
    mimeType: finalMime,
    altText: String(altText || '').slice(0, 240),
    dataUrl: String(dataUrl),
    sizeBytes: Number(sizeBytes || buffer.length),
    url: `/api/images?id=${encodeURIComponent(id)}`,
    createdAt: new Date().toISOString()
  };
  store.images.unshift(record);
  writeLocalStore(store);
  return { ...record, dataUrl: undefined };
}

async function getImages() {
  const cfg = getSupabaseConfig();
  if (cfg) {
    const res = await sbFetch(`/storage/v1/object/list/${STORAGE_BUCKET}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ limit: 200, offset: 0, sortBy: { column: 'created_at', order: 'desc' } })
    });
    if (!res.ok) throw new Error(`Failed to list media (${res.status})`);
    const items = await res.json();
    return (Array.isArray(items) ? items : [])
      .filter(item => item && item.name && !item.name.endsWith('/'))
      .map(item => {
        const mime = (item.metadata && item.metadata.mimetype) || (item.name.toLowerCase().endsWith('.pdf') ? 'application/pdf' : 'image/jpeg');
        return {
          id: item.name,
          filename: item.name,
          mimeType: mime,
          altText: item.name,
          sizeBytes: (item.metadata && item.metadata.size) || 0,
          url: `${cfg.url}/storage/v1/object/public/${STORAGE_BUCKET}/${encodeURIComponent(item.name)}`,
          createdAt: item.created_at || ''
        };
      });
  }
  return readLocalStore().images.map(img => ({
    id: img.id, filename: img.filename, mimeType: img.mimeType,
    altText: img.altText, sizeBytes: img.sizeBytes, url: img.url, createdAt: img.createdAt
  }));
}

async function getImageById(id) {
  if (getSupabaseConfig()) return null; // Supabase serves public URLs directly
  return readLocalStore().images.find(img => img.id === id) || null;
}

async function deleteImage(id) {
  if (getSupabaseConfig()) {
    const res = await sbFetch(`/storage/v1/object/${STORAGE_BUCKET}/${encodeURIComponent(id)}`, {
      method: 'DELETE'
    });
    return res.ok;
  }
  const store = readLocalStore();
  const idx = store.images.findIndex(img => img.id === id);
  if (idx < 0) return false;
  store.images.splice(idx, 1);
  writeLocalStore(store);
  return true;
}

// ============================================================================
// ANALYTICS (Atomic concurrency-safe deduplication via dedup_key)
// ============================================================================
async function recordArticleEvent({ type, slug, visitorId, language, collection, durationMs = 0, scrollDepth = 0, userAgent = '' }) {
  if (type !== 'view' && type !== 'read') return { recorded: false, reason: 'invalid_type' };
  const cleanSlug = String(slug || '').trim().toLowerCase().replace(/[^a-z0-9-_]/g, '');
  if (!cleanSlug || isBotUserAgent(userAgent)) return { recorded: false };

  const cleanVisitor = String(visitorId || 'anon').trim().slice(0, 80) || 'anon';
  const now = new Date();
  const nowMs = now.getTime();
  const dayKey = now.toISOString().slice(0, 10);
  const safeDuration = clampInt(durationMs, 0, 86400000);
  const safeScroll = clampInt(scrollDepth, 0, 100);

  if (type === 'read' && (safeDuration < 15000 || safeScroll < 50)) {
    return { recorded: false, reason: 'engagement_threshold_not_met' };
  }

  const resolvedCollection = resolveCollection(collection, language);
  const resolvedLang = COLLECTIONS[resolvedCollection].language;
  const dedupKey = type === 'view'
    ? `view:${cleanSlug}:${cleanVisitor}:${Math.floor(nowMs / VIEW_DEDUP_WINDOW_MS)}`
    : `read:${cleanSlug}:${cleanVisitor}:${dayKey}`;

  if (getSupabaseConfig()) {
    // Look up actual article collection if present
    let finalCollection = resolvedCollection;
    let finalLang = resolvedLang;
    try {
      const aRes = await sbFetch(`/rest/v1/articles?slug=eq.${encodeURIComponent(cleanSlug)}&select=collection,language`);
      const aRows = aRes.ok ? await aRes.json() : [];
      if (Array.isArray(aRows) && aRows.length) {
        finalCollection = resolveCollection(aRows[0].collection, aRows[0].language);
        finalLang = COLLECTIONS[finalCollection].language;
      }
    } catch {}

    const eventRow = {
      id: `evt_${nowMs}_${Math.random().toString(36).slice(2, 7)}`,
      type,
      slug: cleanSlug,
      visitor_id: cleanVisitor,
      dedup_key: dedupKey,
      is_unique_day: type === 'view',
      language: finalLang,
      collection: finalCollection,
      duration_ms: type === 'read' ? safeDuration : 0,
      scroll_depth: type === 'read' ? safeScroll : 0,
      day_key: dayKey,
      created_at: now.toISOString()
    };

    const insRes = await sbFetch('/rest/v1/analytics_events?on_conflict=dedup_key', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Prefer: 'resolution=ignore-duplicates,return=representation'
      },
      body: JSON.stringify(eventRow)
    });
    if (!insRes.ok) {
      if (insRes.status === 409) return { recorded: false, reason: 'duplicate_event' };
      throw new Error(`Analytics write failed (${insRes.status})`);
    }
    const inserted = await insRes.json();
    return { recorded: Array.isArray(inserted) && inserted.length > 0 };
  }

  // Local fallback
  const store = readLocalStore();
  if (type === 'view') {
    const dup = store.analyticsEvents.some(e =>
      e.type === 'view' && e.slug === cleanSlug && e.visitorId === cleanVisitor &&
      (nowMs - new Date(e.timestamp).getTime()) < VIEW_DEDUP_WINDOW_MS
    );
    if (dup) return { recorded: false, reason: 'deduplicated_recent_view' };
    const prev = store.articleViews[cleanSlug] ? Number(store.articleViews[cleanSlug].views || 0) : 0;
    store.articleViews[cleanSlug] = { views: prev + 1, lastViewedAt: now.toISOString() };
    store.analyticsEvents.push({
      id: `evt_${nowMs}_${Math.random().toString(36).slice(2, 6)}`,
      type: 'view', slug: cleanSlug, visitorId: cleanVisitor,
      dedupKey, language: resolvedLang, collection: resolvedCollection,
      timestamp: now.toISOString(), dayKey
    });
    writeLocalStore(store);
    return { recorded: true, views: prev + 1 };
  }

  const alreadyRead = store.analyticsEvents.some(
    e => e.type === 'read' && e.slug === cleanSlug && e.visitorId === cleanVisitor && e.dayKey === dayKey
  );
  if (alreadyRead) return { recorded: false, reason: 'duplicate_read' };
  store.analyticsEvents.push({
    id: `evt_${nowMs}_${Math.random().toString(36).slice(2, 6)}`,
    type: 'read', slug: cleanSlug, visitorId: cleanVisitor,
    dedupKey, language: resolvedLang, collection: resolvedCollection,
    durationMs: safeDuration, scrollDepth: safeScroll,
    timestamp: now.toISOString(), dayKey
  });
  writeLocalStore(store);
  return { recorded: true };
}

async function getArticleViews(slug) {
  const cleanSlug = String(slug || '').trim().toLowerCase().replace(/[^a-z0-9-_]/g, '');
  if (!cleanSlug) return 0;
  if (getSupabaseConfig()) {
    const res = await sbFetch(`/rest/v1/analytics_events?slug=eq.${encodeURIComponent(cleanSlug)}&type=eq.view&select=id`, {
      headers: { Prefer: 'count=exact' }
    });
    const range = res.headers.get('content-range') || '';
    return Number(range.split('/')[1] || 0);
  }
  const store = readLocalStore();
  return store.articleViews[cleanSlug] ? Number(store.articleViews[cleanSlug].views || 0) : 0;
}

async function incrementArticleViews(slug, meta = {}) {
  const res = await recordArticleEvent({ type: 'view', slug, ...meta });
  return res.views !== undefined ? res.views : await getArticleViews(slug);
}

function aggregateAnalytics({ articles, events, totalSubscribers }) {
  const views = events.filter(e => e.type === 'view');
  const reads = events.filter(e => e.type === 'read');
  const uniqueVisitors = new Set(views.map(v => v.visitorId)).size;

  const byArticle = {};
  articles.forEach(a => {
    byArticle[a.slug] = {
      id: a.id, slug: a.slug, title: a.title, collection: a.collection,
      type: a.type, language: a.language, status: a.status, publishedAt: a.publishedAt,
      views: 0, uniqueVisitors: new Set(), reads: 0
    };
  });

  const byCollection = {
    english_notes_perspectives: { id: 'english_notes_perspectives', label: COLLECTIONS.english_notes_perspectives.label, views: 0, reads: 0, articles: 0 },
    marathi_notes_perspectives: { id: 'marathi_notes_perspectives', label: COLLECTIONS.marathi_notes_perspectives.label, views: 0, reads: 0, articles: 0 },
    viskatlele_savartana: { id: 'viskatlele_savartana', label: COLLECTIONS.viskatlele_savartana.label, views: 0, reads: 0, articles: 0 }
  };

  articles.forEach(a => {
    if (byCollection[a.collection]) byCollection[a.collection].articles += 1;
  });

  views.forEach(v => {
    if (!byArticle[v.slug]) {
      const col = resolveCollection(v.collection, v.language);
      byArticle[v.slug] = { slug: v.slug, title: v.slug, collection: col, type: 'article', language: COLLECTIONS[col].language, status: 'published', publishedAt: '', views: 0, uniqueVisitors: new Set(), reads: 0 };
    }
    byArticle[v.slug].views += 1;
    byArticle[v.slug].uniqueVisitors.add(v.visitorId);
    const colKey = byArticle[v.slug].collection;
    if (byCollection[colKey]) byCollection[colKey].views += 1;
  });

  reads.forEach(r => {
    if (!byArticle[r.slug]) {
      const col = resolveCollection(r.collection, r.language);
      byArticle[r.slug] = { slug: r.slug, title: r.slug, collection: col, type: 'article', language: COLLECTIONS[col].language, status: 'published', publishedAt: '', views: 0, uniqueVisitors: new Set(), reads: 0 };
    }
    byArticle[r.slug].reads += 1;
    const colKey = byArticle[r.slug].collection;
    if (byCollection[colKey]) byCollection[colKey].reads += 1;
  });

  const articleStats = Object.values(byArticle).map(item => ({
    slug: item.slug, title: item.title, collection: item.collection, type: item.type,
    language: item.language, status: item.status, publishedAt: item.publishedAt,
    views: item.views, uniqueVisitors: item.uniqueVisitors.size, reads: item.reads,
    readThroughRate: item.views > 0 ? Math.round((item.reads / item.views) * 100) : 0
  }));

  const monthlyMap = {};
  events.forEach(e => {
    const month = String(e.timestamp || '').slice(0, 7) || 'unknown';
    if (!monthlyMap[month]) monthlyMap[month] = { month, views: 0, reads: 0 };
    if (e.type === 'view') monthlyMap[month].views += 1;
    if (e.type === 'read') monthlyMap[month].reads += 1;
  });

  const recentActivity = [...articles]
    .sort((a, b) => String(b.updatedAt || b.createdAt || '').localeCompare(String(a.updatedAt || a.createdAt || '')))
    .slice(0, 6)
    .map(a => ({ id: a.id, title: a.title, collection: a.collection, status: a.status, updatedAt: a.updatedAt || a.createdAt }));

  return {
    totalPublished: articles.filter(a => a.status === 'published').length,
    totalDrafts: articles.filter(a => a.status === 'draft').length,
    totalArchived: articles.filter(a => a.status === 'archived').length,
    totalNewsletters: articles.filter(a => a.type === 'newsletter').length,
    totalViews: views.length,
    uniqueVisitors,
    qualifiedReads: reads.length,
    readThroughRate: views.length > 0 ? Math.round((reads.length / views.length) * 100) : 0,
    englishViews: views.filter(v => (v.language || 'en') === 'en').length,
    marathiViews: views.filter(v => v.language === 'mr').length,
    totalSubscribers,
    byCollection: Object.values(byCollection),
    monthlyTrends: Object.values(monthlyMap).sort((a, b) => a.month.localeCompare(b.month)),
    articles: articleStats,
    mostViewed: [...articleStats].sort((a, b) => b.views - a.views).slice(0, 5),
    mostRead: [...articleStats].sort((a, b) => b.reads - a.reads).slice(0, 5),
    recentActivity
  };
}

async function getAnalyticsSummary() {
  if (getSupabaseConfig()) {
    const [articles, evRes, subRes] = await Promise.all([
      getAllArticles(),
      sbFetch('/rest/v1/analytics_events?select=type,slug,visitor_id,language,collection,duration_ms,scroll_depth,day_key,created_at&order=created_at.desc&limit=5000'),
      sbFetch('/rest/v1/subscribers?select=id', { headers: { Prefer: 'count=exact' } })
    ]);
    const evRows = evRes.ok ? await evRes.json() : [];
    const events = (Array.isArray(evRows) ? evRows : []).map(r => ({
      type: r.type, slug: r.slug, visitorId: r.visitor_id,
      language: r.language, collection: r.collection,
      durationMs: r.duration_ms, scrollDepth: r.scroll_depth,
      dayKey: r.day_key, timestamp: r.created_at
    }));
    const range = subRes.headers.get('content-range') || '';
    const totalSubscribers = Number(range.split('/')[1] || 0);
    return aggregateAnalytics({ articles, events, totalSubscribers });
  }

  const store = readLocalStore();
  return aggregateAnalytics({
    articles: store.articles,
    events: store.analyticsEvents || [],
    totalSubscribers: store.subscribers.length
  });
}

// ============================================================================
// TESTIMONIALS / FEEDBACKS (Therapy, Aspirants, Workshops & Projects)
// ============================================================================
const TESTIMONIAL_CATEGORIES = new Set(['therapy', 'aspirants', 'workshops']);

function mapTestimonialFromRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    category: TESTIMONIAL_CATEGORIES.has(row.category) ? row.category : 'therapy',
    quote: row.quote || '',
    attribution: row.attribution || '',
    subtitle: row.subtitle || '',
    status: row.status === 'draft' ? 'draft' : 'published',
    sortOrder: Number(row.sort_order || 0),
    createdAt: row.created_at || '',
    updatedAt: row.updated_at || ''
  };
}

async function getAllTestimonials() {
  if (getSupabaseConfig()) {
    const res = await sbFetch('/rest/v1/testimonials?select=*&order=sort_order.asc,created_at.desc');
    if (!res.ok) throw new Error(`Failed to fetch testimonials (${res.status})`);
    const rows = await res.json();
    return (Array.isArray(rows) ? rows : []).map(mapTestimonialFromRow);
  }
  const store = readLocalStore();
  return Array.isArray(store.testimonials) ? store.testimonials : [];
}

async function getPublishedTestimonials(category) {
  const cat = TESTIMONIAL_CATEGORIES.has(category) ? category : '';
  if (getSupabaseConfig()) {
    const filter = cat ? `&category=eq.${encodeURIComponent(cat)}` : '';
    const res = await sbFetch(`/rest/v1/testimonials?select=*&status=eq.published${filter}&order=sort_order.asc,created_at.desc`);
    if (!res.ok) throw await sbError('Failed to fetch public testimonials', res);
    const rows = await res.json();
    return (Array.isArray(rows) ? rows : []).map(mapTestimonialFromRow);
  }
  const store = readLocalStore();
  const list = (Array.isArray(store.testimonials) ? store.testimonials : []).filter(t => t.status === 'published');
  return cat ? list.filter(t => t.category === cat) : list;
}

async function saveTestimonial(payload) {
  const now = new Date().toISOString();
  const category = TESTIMONIAL_CATEGORIES.has(payload.category) ? payload.category : 'therapy';
  const status = payload.status === 'draft' ? 'draft' : 'published';
  const sortOrder = clampInt(payload.sortOrder, 0, 9999);

  if (getSupabaseConfig()) {
    if (payload.id) {
      const existingRes = await sbFetch(`/rest/v1/testimonials?id=eq.${encodeURIComponent(payload.id)}&select=*`);
      const existingRows = existingRes.ok ? await existingRes.json() : [];
      if (Array.isArray(existingRows) && existingRows.length) {
        const existing = existingRows[0];
        const patch = {
          category: payload.category && TESTIMONIAL_CATEGORIES.has(payload.category) ? payload.category : existing.category,
          quote: payload.quote !== undefined ? String(payload.quote).trim() : existing.quote,
          attribution: payload.attribution !== undefined ? String(payload.attribution).trim() : existing.attribution,
          subtitle: payload.subtitle !== undefined ? String(payload.subtitle).trim() : existing.subtitle,
          status: payload.status ? status : existing.status,
          sort_order: payload.sortOrder !== undefined ? sortOrder : existing.sort_order,
          updated_at: now
        };
        const updRes = await sbFetch(`/rest/v1/testimonials?id=eq.${encodeURIComponent(payload.id)}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json', Prefer: 'return=representation' },
          body: JSON.stringify(patch)
        });
        if (!updRes.ok) throw new Error(`Failed to update testimonial (${updRes.status})`);
        const updated = await updRes.json();
        return mapTestimonialFromRow(updated[0]);
      }
    }
    const id = payload.id || `test_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const row = {
      id,
      category,
      quote: String(payload.quote || '').trim(),
      attribution: String(payload.attribution || '').trim(),
      subtitle: String(payload.subtitle || '').trim(),
      status,
      sort_order: sortOrder,
      created_at: now,
      updated_at: now
    };
    const insRes = await sbFetch('/rest/v1/testimonials', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Prefer: 'return=representation' },
      body: JSON.stringify(row)
    });
    if (!insRes.ok) throw new Error(`Failed to create testimonial (${insRes.status})`);
    const created = await insRes.json();
    return mapTestimonialFromRow(created[0]);
  }

  const store = readLocalStore();
  if (!Array.isArray(store.testimonials)) store.testimonials = [];
  const id = payload.id || `test_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const idx = store.testimonials.findIndex(t => t.id === id);
  if (idx >= 0) {
    const existing = store.testimonials[idx];
    store.testimonials[idx] = {
      ...existing,
      category: payload.category && TESTIMONIAL_CATEGORIES.has(payload.category) ? payload.category : existing.category,
      quote: payload.quote !== undefined ? String(payload.quote).trim() : existing.quote,
      attribution: payload.attribution !== undefined ? String(payload.attribution).trim() : existing.attribution,
      subtitle: payload.subtitle !== undefined ? String(payload.subtitle).trim() : existing.subtitle,
      status: payload.status ? status : existing.status,
      sortOrder: payload.sortOrder !== undefined ? sortOrder : existing.sortOrder,
      updatedAt: now
    };
    writeLocalStore(store);
    return store.testimonials[idx];
  }
  const created = {
    id, category,
    quote: String(payload.quote || '').trim(),
    attribution: String(payload.attribution || '').trim(),
    subtitle: String(payload.subtitle || '').trim(),
    status, sortOrder, createdAt: now, updatedAt: now
  };
  store.testimonials.unshift(created);
  writeLocalStore(store);
  return created;
}

async function deleteTestimonial(id) {
  if (getSupabaseConfig()) {
    const res = await sbFetch(`/rest/v1/testimonials?id=eq.${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Prefer: 'return=representation' }
    });
    if (!res.ok) return false;
    const rows = await res.json();
    return Array.isArray(rows) && rows.length > 0;
  }
  const store = readLocalStore();
  if (!Array.isArray(store.testimonials)) return false;
  const idx = store.testimonials.findIndex(t => t.id === id);
  if (idx < 0) return false;
  store.testimonials.splice(idx, 1);
  writeLocalStore(store);
  return true;
}

module.exports = {
  COLLECTIONS,
  addSubscriber,
  getArticleViews,
  incrementArticleViews,
  recordArticleEvent,
  getAllArticles,
  getPublishedArticles,
  saveArticle,
  deleteArticle,
  saveImage,
  getImages,
  getImageById,
  deleteImage,
  getAnalyticsSummary,
  getAllTestimonials,
  getPublishedTestimonials,
  saveTestimonial,
  deleteTestimonial
};
