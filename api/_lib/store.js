const fs = require('fs');
const path = require('path');

function getLocalStorePath() {
  const isVercel = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
  return isVercel ? '/tmp/take2-store.json' : path.join(process.cwd(), 'data', 'take2-store.json');
}

function seedArticles() {
  return [
    {
      id: 'art_exhaustion',
      slug: 'two-kinds-of-exhaustion',
      title: 'Two Kinds of Exhaustion',
      subtitle: 'Effort vs Overwhelm',
      language: 'en',
      category: 'Notes & Perspectives',
      status: 'published',
      publishedAt: '2026-12-01',
      url: 'articles/two-kinds-of-exhaustion.html',
      builtin: true,
      excerpt: 'We often talk about exhaustion as if it is one thing. I’m not sure it is. One comes from effort — the other comes from overwhelm.',
      contentHtml: '',
      createdAt: '2026-12-01T00:00:00.000Z',
      updatedAt: '2026-12-01T00:00:00.000Z'
    },
    {
      id: 'art_oct_en',
      slug: 'october-2026-english',
      title: 'October at Take 2 | A Few Beginnings',
      subtitle: 'October 2026 English Newsletter',
      language: 'en',
      category: 'English Newsletter',
      status: 'published',
      publishedAt: '2026-10-15',
      url: 'assets/newsletter-october-2026-english.pdf',
      builtin: true,
      excerpt: 'The birth of Take 2 Collective, October Brain Health workshops, and the launch of Movement Lab.',
      contentHtml: '',
      createdAt: '2026-10-15T00:00:00.000Z',
      updatedAt: '2026-10-15T00:00:00.000Z'
    },
    {
      id: 'art_oct_mr',
      slug: 'october-2026-marathi',
      title: 'ऑक्टोबर २०२६ - न्यूजलेटर (मराठी आवृत्ती)',
      subtitle: 'Viskatlele Savartana Series',
      language: 'mr',
      category: 'Marathi Newsletter',
      status: 'published',
      publishedAt: '2026-10-15',
      url: 'assets/newsletter-october-2026-marathi.pdf',
      builtin: true,
      excerpt: 'Take 2 Collective ची सुरुवात, ऑक्टोबरमधील कार्यशाळा आणि Movement Lab उपक्रमाची झलक.',
      contentHtml: '',
      createdAt: '2026-10-15T00:00:00.000Z',
      updatedAt: '2026-10-15T00:00:00.000Z'
    }
  ];
}

function readLocalStore() {
  const filePath = getLocalStorePath();
  try {
    if (!fs.existsSync(filePath)) {
      return {
        subscribers: [],
        articleViews: {},
        articles: seedArticles(),
        images: [],
        analyticsEvents: []
      };
    }
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      subscribers: Array.isArray(parsed.subscribers) ? parsed.subscribers : [],
      articleViews: parsed.articleViews && typeof parsed.articleViews === 'object' ? parsed.articleViews : {},
      articles: Array.isArray(parsed.articles) && parsed.articles.length ? parsed.articles : seedArticles(),
      images: Array.isArray(parsed.images) ? parsed.images : [],
      analyticsEvents: Array.isArray(parsed.analyticsEvents) ? parsed.analyticsEvents : []
    };
  } catch {
    return {
      subscribers: [],
      articleViews: {},
      articles: seedArticles(),
      images: [],
      analyticsEvents: []
    };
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

async function addSubscriber({ name, email, edition, source }) {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const cleanName = String(name || '').trim().slice(0, 120);
  const cleanEdition = String(edition || 'english').trim().slice(0, 40);
  const cleanSource = String(source || 'website').trim().slice(0, 80);

  const store = readLocalStore();
  const existing = store.subscribers.find(s => s.email === normalizedEmail);
  if (existing) {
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

function isBotUserAgent(ua) {
  if (!ua) return false;
  return /bot|crawler|spider|slurp|headless|lighthouse|curl|wget|python-requests/i.test(String(ua));
}

async function recordArticleEvent({ type, slug, visitorId, language, durationMs = 0, scrollDepth = 0, userAgent = '' }) {
  const cleanSlug = String(slug || '').trim().toLowerCase().replace(/[^a-z0-9-_]/g, '');
  if (!cleanSlug || isBotUserAgent(userAgent)) return { recorded: false };

  const store = readLocalStore();
  const cleanVisitor = String(visitorId || 'anon').slice(0, 80);
  const now = new Date();
  const dayKey = now.toISOString().slice(0, 10);

  if (type === 'view') {
    const prev = store.articleViews[cleanSlug] ? Number(store.articleViews[cleanSlug].views || 0) : 0;
    store.articleViews[cleanSlug] = { views: prev + 1, lastViewedAt: now.toISOString() };

    const alreadyViewedToday = store.analyticsEvents.some(
      e => e.type === 'view' && e.slug === cleanSlug && e.visitorId === cleanVisitor && e.dayKey === dayKey
    );
    store.analyticsEvents.push({
      id: `evt_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      type: 'view',
      slug: cleanSlug,
      visitorId: cleanVisitor,
      isUniqueDay: !alreadyViewedToday,
      language: language || 'en',
      timestamp: now.toISOString(),
      dayKey
    });
    writeLocalStore(store);
    return { recorded: true, views: prev + 1 };
  }

  if (type === 'read') {
    // Qualified read criteria: >= 15s visible AND >= 50% scroll depth, once per visitor per article per day
    if (Number(durationMs) < 15000 || Number(scrollDepth) < 50) {
      return { recorded: false, reason: 'engagement_threshold_not_met' };
    }
    const alreadyRead = store.analyticsEvents.some(
      e => e.type === 'read' && e.slug === cleanSlug && e.visitorId === cleanVisitor && e.dayKey === dayKey
    );
    if (alreadyRead) {
      return { recorded: false, reason: 'duplicate_read' };
    }
    store.analyticsEvents.push({
      id: `evt_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      type: 'read',
      slug: cleanSlug,
      visitorId: cleanVisitor,
      language: language || 'en',
      durationMs: Number(durationMs),
      scrollDepth: Number(scrollDepth),
      timestamp: now.toISOString(),
      dayKey
    });
    writeLocalStore(store);
    return { recorded: true };
  }

  return { recorded: false };
}

async function getArticleViews(slug) {
  const cleanSlug = String(slug || '').trim().toLowerCase().replace(/[^a-z0-9-_]/g, '');
  if (!cleanSlug) return 0;
  const store = readLocalStore();
  return store.articleViews[cleanSlug] ? Number(store.articleViews[cleanSlug].views || 0) : 0;
}

async function incrementArticleViews(slug, meta = {}) {
  const res = await recordArticleEvent({ type: 'view', slug, ...meta });
  return res.views || (await getArticleViews(slug));
}

function getAllArticles() {
  return readLocalStore().articles;
}

function getPublishedArticles() {
  return readLocalStore().articles.filter(a => a.status === 'published');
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

function saveArticle(payload) {
  const store = readLocalStore();
  const now = new Date().toISOString();
  const id = payload.id || `art_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const idx = store.articles.findIndex(a => a.id === id);

  if (idx >= 0) {
    const existing = store.articles[idx];
    const updated = {
      ...existing,
      title: payload.title !== undefined ? String(payload.title).trim() : existing.title,
      subtitle: payload.subtitle !== undefined ? String(payload.subtitle).trim() : existing.subtitle,
      language: payload.language === 'mr' ? 'mr' : (payload.language === 'en' ? 'en' : existing.language),
      category: payload.category !== undefined ? String(payload.category).trim() : existing.category,
      status: ['draft', 'published', 'archived'].includes(payload.status) ? payload.status : existing.status,
      publishedAt: payload.publishedAt || existing.publishedAt,
      coverImageUrl: payload.coverImageUrl !== undefined ? payload.coverImageUrl : existing.coverImageUrl,
      excerpt: payload.excerpt !== undefined ? String(payload.excerpt).trim() : existing.excerpt,
      contentHtml: payload.contentHtml !== undefined ? String(payload.contentHtml) : existing.contentHtml,
      updatedAt: now
    };
    store.articles[idx] = updated;
    writeLocalStore(store);
    return updated;
  }

  let baseSlug = slugify(payload.slug || payload.title);
  let slug = baseSlug;
  let counter = 2;
  while (store.articles.some(a => a.slug === slug)) {
    slug = `${baseSlug}-${counter++}`;
  }

  const created = {
    id,
    slug,
    title: String(payload.title || 'Untitled').trim(),
    subtitle: String(payload.subtitle || '').trim(),
    language: payload.language === 'mr' ? 'mr' : 'en',
    category: String(payload.category || (payload.language === 'mr' ? 'Marathi Newsletter' : 'English Newsletter')).trim(),
    status: ['draft', 'published', 'archived'].includes(payload.status) ? payload.status : 'draft',
    publishedAt: payload.publishedAt || now.slice(0, 10),
    url: `article.html?slug=${encodeURIComponent(slug)}`,
    coverImageUrl: payload.coverImageUrl || '',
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

function deleteArticle(id) {
  const store = readLocalStore();
  const idx = store.articles.findIndex(a => a.id === id);
  if (idx < 0) return false;
  store.articles.splice(idx, 1);
  writeLocalStore(store);
  return true;
}

function saveImage({ filename, mimeType, altText, dataUrl, sizeBytes }) {
  const store = readLocalStore();
  const id = `img_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const record = {
    id,
    filename: String(filename || 'image').slice(0, 120),
    mimeType: String(mimeType || 'image/jpeg'),
    altText: String(altText || '').slice(0, 240),
    dataUrl: String(dataUrl || ''),
    sizeBytes: Number(sizeBytes || 0),
    url: `/api/images?id=${encodeURIComponent(id)}`,
    createdAt: new Date().toISOString()
  };
  store.images.unshift(record);
  writeLocalStore(store);
  return { ...record, dataUrl: undefined };
}

function getImages() {
  return readLocalStore().images.map(img => ({
    id: img.id,
    filename: img.filename,
    mimeType: img.mimeType,
    altText: img.altText,
    sizeBytes: img.sizeBytes,
    url: img.url,
    createdAt: img.createdAt
  }));
}

function getImageById(id) {
  return readLocalStore().images.find(img => img.id === id) || null;
}

function deleteImage(id) {
  const store = readLocalStore();
  const idx = store.images.findIndex(img => img.id === id);
  if (idx < 0) return false;
  store.images.splice(idx, 1);
  writeLocalStore(store);
  return true;
}

function getAnalyticsSummary() {
  const store = readLocalStore();
  const events = store.analyticsEvents || [];
  const views = events.filter(e => e.type === 'view');
  const reads = events.filter(e => e.type === 'read');
  const uniqueVisitors = new Set(views.map(v => v.visitorId)).size;

  const byArticle = {};
  store.articles.forEach(a => {
    byArticle[a.slug] = {
      slug: a.slug,
      title: a.title,
      language: a.language,
      status: a.status,
      views: 0,
      uniqueVisitors: new Set(),
      reads: 0
    };
  });

  views.forEach(v => {
    if (!byArticle[v.slug]) {
      byArticle[v.slug] = { slug: v.slug, title: v.slug, language: v.language || 'en', status: 'published', views: 0, uniqueVisitors: new Set(), reads: 0 };
    }
    byArticle[v.slug].views += 1;
    byArticle[v.slug].uniqueVisitors.add(v.visitorId);
  });

  reads.forEach(r => {
    if (!byArticle[r.slug]) {
      byArticle[r.slug] = { slug: r.slug, title: r.slug, language: r.language || 'en', status: 'published', views: 0, uniqueVisitors: new Set(), reads: 0 };
    }
    byArticle[r.slug].reads += 1;
  });

  const articleStats = Object.values(byArticle).map(item => ({
    slug: item.slug,
    title: item.title,
    language: item.language,
    status: item.status,
    views: item.views,
    uniqueVisitors: item.uniqueVisitors.size,
    reads: item.reads,
    readThroughRate: item.views > 0 ? Math.round((item.reads / item.views) * 100) : 0
  }));

  const englishViews = views.filter(v => (v.language || 'en') === 'en').length;
  const marathiViews = views.filter(v => v.language === 'mr').length;

  const monthlyMap = {};
  events.forEach(e => {
    const month = (e.timestamp || '').slice(0, 7) || 'unknown';
    if (!monthlyMap[month]) monthlyMap[month] = { month, views: 0, reads: 0 };
    if (e.type === 'view') monthlyMap[month].views += 1;
    if (e.type === 'read') monthlyMap[month].reads += 1;
  });

  return {
    totalViews: views.length,
    uniqueVisitors,
    qualifiedReads: reads.length,
    readThroughRate: views.length > 0 ? Math.round((reads.length / views.length) * 100) : 0,
    englishViews,
    marathiViews,
    totalSubscribers: store.subscribers.length,
    monthlyTrends: Object.values(monthlyMap).sort((a, b) => a.month.localeCompare(b.month)),
    articles: articleStats,
    mostViewed: [...articleStats].sort((a, b) => b.views - a.views).slice(0, 5),
    mostRead: [...articleStats].sort((a, b) => b.reads - a.reads).slice(0, 5)
  };
}

module.exports = {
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
  getAnalyticsSummary
};
