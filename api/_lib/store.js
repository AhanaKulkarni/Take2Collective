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

function getLocalStorePath() {
  const isVercel = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
  return isVercel ? '/tmp/take2-store.json' : path.join(process.cwd(), 'data', 'take2-store.json');
}

function seedArticles() {
  return [
    {
      id: 'art_oct_en',
      slug: 'october-2026-english',
      title: 'October at Take 2 | A Few Beginnings',
      subtitle: 'October 2026 English Newsletter',
      collection: 'english_notes_perspectives',
      type: 'newsletter',
      issueNumber: '',
      author: 'Prachiti',
      language: 'en',
      category: 'English Newsletter',
      status: 'published',
      publishedAt: '2026-10-15',
      url: 'assets/newsletter-october-2026-english.pdf',
      pdfUrl: 'assets/newsletter-october-2026-english.pdf',
      coverImageUrl: '',
      builtin: true,
      excerpt: 'The birth of Take 2 Collective, October Brain Health workshops, and the launch of Movement Lab.',
      contentHtml: '',
      createdAt: '2026-10-15T00:00:00.000Z',
      updatedAt: '2026-10-15T00:00:00.000Z'
    },
    {
      id: 'art_myth_20s',
      slug: 'myth-20s',
      title: 'The Myth of Having It All Figured Out in Your 20s: A Lifespan Perspective',
      subtitle: 'Thoughts of the Therapist',
      collection: 'english_notes_perspectives',
      type: 'article',
      issueNumber: '',
      author: 'Prachiti',
      language: 'en',
      category: 'Thoughts of the Therapist',
      status: 'published',
      publishedAt: '2026-09-20',
      url: 'therapy.html?article=myth-20s',
      pdfUrl: '',
      coverImageUrl: '',
      builtin: true,
      excerpt: 'A lifespan perspective on navigating your twenties without feeling behind.',
      contentHtml: '',
      createdAt: '2026-09-20T00:00:00.000Z',
      updatedAt: '2026-09-20T00:00:00.000Z'
    },
    {
      id: 'art_knowing_changing',
      slug: 'knowing-changing',
      title: "When You Know What Needs to Change, But Can't Seem to Change It!",
      subtitle: 'Thoughts of the Therapist',
      collection: 'english_notes_perspectives',
      type: 'article',
      issueNumber: '',
      author: 'Prachiti',
      language: 'en',
      category: 'Thoughts of the Therapist',
      status: 'published',
      publishedAt: '2026-09-10',
      url: 'therapy.html?article=knowing-changing',
      pdfUrl: '',
      coverImageUrl: '',
      builtin: true,
      excerpt: 'Exploring the gap between insight and sustainable behavioural change.',
      contentHtml: '',
      createdAt: '2026-09-10T00:00:00.000Z',
      updatedAt: '2026-09-10T00:00:00.000Z'
    },
    {
      id: 'art_beyond_okay',
      slug: 'beyond-being-okay',
      title: 'Beyond Being Okay: What Does It Mean to Flourish?',
      subtitle: 'Thoughts of the Therapist',
      collection: 'english_notes_perspectives',
      type: 'article',
      issueNumber: '',
      author: 'Prachiti',
      language: 'en',
      category: 'Thoughts of the Therapist',
      status: 'published',
      publishedAt: '2026-09-01',
      url: 'therapy.html?article=beyond-being-okay',
      pdfUrl: '',
      coverImageUrl: '',
      builtin: true,
      excerpt: 'Moving beyond merely coping towards intentional living and wellbeing.',
      contentHtml: '',
      createdAt: '2026-09-01T00:00:00.000Z',
      updatedAt: '2026-09-01T00:00:00.000Z'
    },
    {
      id: 'art_oct_mr',
      slug: 'october-2026-marathi',
      title: 'ऑक्टोबर २०२६ - न्यूजलेटर (मराठी आवृत्ती)',
      subtitle: 'ऑक्टोबर २०२६ मराठी आवृत्ती',
      collection: 'marathi_notes_perspectives',
      type: 'newsletter',
      issueNumber: '',
      author: 'Prachiti',
      language: 'mr',
      category: 'Marathi Newsletter',
      status: 'published',
      publishedAt: '2026-10-15',
      url: 'assets/newsletter-october-2026-marathi.pdf',
      pdfUrl: 'assets/newsletter-october-2026-marathi.pdf',
      coverImageUrl: '',
      builtin: true,
      excerpt: 'Take 2 Collective ची सुरुवात, ऑक्टोबरमधील कार्यशाळा आणि Movement Lab उपक्रमाची झलक.',
      contentHtml: '',
      createdAt: '2026-10-15T00:00:00.000Z',
      updatedAt: '2026-10-15T00:00:00.000Z'
    },
    {
      id: 'art_viskatlele_1',
      slug: 'viskatlele-savartana-1',
      title: 'पुष्प क्र. १ – स्पर्धा परीक्षांच्या शर्यतीत...',
      subtitle: 'विस्कटलेलं सावरताना मासिक मराठी लेखमाला',
      collection: 'viskatlele_savartana',
      type: 'article',
      issueNumber: 'पुष्प क्र. १',
      author: 'Prachiti',
      language: 'mr',
      category: 'विस्कटलेलं सावरताना',
      status: 'published',
      publishedAt: '2026-10-20',
      url: 'article.html?slug=viskatlele-savartana-1',
      pdfUrl: '',
      coverImageUrl: '',
      builtin: true,
      excerpt: 'विस्कटलेलं सावरताना लेखमालेतील पहिले पुष्प — स्पर्धा परीक्षांच्या प्रवासातील भावनिक आणि मानसिक अनुभव.',
      contentHtml: '<p>विस्कटलेलं सावरताना या मासिक मराठी लेखमालेतील हा पहिला लेख आहे. संपूर्ण मूळ लेख येथे संपादित करून किंवा अपलोड करून प्रकाशित करता येईल.</p>',
      createdAt: '2026-10-20T00:00:00.000Z',
      updatedAt: '2026-10-20T00:00:00.000Z'
    },
    {
      id: 'art_exhaustion',
      slug: 'two-kinds-of-exhaustion',
      title: 'Two Kinds of Exhaustion',
      subtitle: 'Effort vs Overwhelm',
      collection: 'english_notes_perspectives',
      type: 'article',
      issueNumber: '',
      author: 'Prachiti',
      language: 'en',
      category: 'Notes & Perspectives',
      status: 'draft',
      publishedAt: '2026-12-01',
      url: 'articles/two-kinds-of-exhaustion.html',
      pdfUrl: '',
      coverImageUrl: '',
      builtin: true,
      excerpt: 'We often talk about exhaustion as if it is one thing. I’m not sure it is. One comes from effort — the other comes from overwhelm.',
      contentHtml: '',
      createdAt: '2026-12-01T00:00:00.000Z',
      updatedAt: '2026-12-01T00:00:00.000Z'
    }
  ];
}

function normalizeArticle(art) {
  let collection = art.collection;
  if (collection === 'english_notes') collection = 'english_notes_perspectives';
  if (collection === 'marathi_notes') collection = 'marathi_notes_perspectives';
  if (!collection || !COLLECTIONS[collection]) {
    if (art.id === 'art_viskatlele_1' || (art.category && art.category.includes('विस्कटलेलं'))) {
      collection = 'viskatlele_savartana';
    } else if (art.language === 'mr') {
      collection = 'marathi_notes_perspectives';
    } else {
      collection = 'english_notes_perspectives';
    }
  }
  const type = art.type === 'newsletter' || (art.pdfUrl && !art.contentHtml) || String(art.url || '').endsWith('.pdf')
    ? 'newsletter'
    : 'article';
  const language = COLLECTIONS[collection].language;
  return {
    ...art,
    collection,
    type,
    language,
    issueNumber: art.issueNumber || '',
    author: art.author || 'Prachiti',
    pdfUrl: art.pdfUrl || (String(art.url || '').endsWith('.pdf') ? art.url : ''),
    coverImageUrl: art.coverImageUrl || ''
  };
}

function migrateArticles(existingList) {
  const list = Array.isArray(existingList) ? existingList.map(normalizeArticle) : [];
  const seeds = seedArticles();
  let changed = false;
  list.forEach(a => {
    if (a.id === 'art_exhaustion' && a.status === 'published') {
      a.status = 'draft';
      changed = true;
    }
    if (a.id === 'art_oct_mr' && a.collection !== 'marathi_notes_perspectives') {
      a.collection = 'marathi_notes_perspectives';
      a.subtitle = 'ऑक्टोबर २०२६ मराठी आवृत्ती';
      changed = true;
    }
  });
  seeds.forEach(seed => {
    const exists = list.some(a => a.id === seed.id || a.slug === seed.slug);
    if (!exists) {
      list.push(seed);
      changed = true;
    }
  });
  return { articles: list, changed };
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
    const { articles, changed } = migrateArticles(parsed.articles);
    const store = {
      subscribers: Array.isArray(parsed.subscribers) ? parsed.subscribers : [],
      articleViews: parsed.articleViews && typeof parsed.articleViews === 'object' ? parsed.articleViews : {},
      articles,
      images: Array.isArray(parsed.images) ? parsed.images : [],
      analyticsEvents: Array.isArray(parsed.analyticsEvents) ? parsed.analyticsEvents : []
    };
    if (changed) {
      try { writeLocalStore(store); } catch {}
    }
    return store;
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

const VIEW_DEDUP_WINDOW_MS = 30 * 60 * 1000; // 30 minutes

async function recordArticleEvent({ type, slug, visitorId, language, collection, durationMs = 0, scrollDepth = 0, userAgent = '' }) {
  const cleanSlug = String(slug || '').trim().toLowerCase().replace(/[^a-z0-9-_]/g, '');
  if (!cleanSlug || isBotUserAgent(userAgent)) return { recorded: false };

  const store = readLocalStore();
  const cleanVisitor = String(visitorId || 'anon').slice(0, 80);
  const now = new Date();
  const nowMs = now.getTime();
  const dayKey = now.toISOString().slice(0, 10);

  const matchedArticle = store.articles.find(a => a.slug === cleanSlug);
  const resolvedCollection = collection || (matchedArticle ? matchedArticle.collection : (language === 'mr' ? 'marathi_notes_perspectives' : 'english_notes_perspectives'));
  const resolvedLang = COLLECTIONS[resolvedCollection] ? COLLECTIONS[resolvedCollection].language : (language === 'mr' ? 'mr' : 'en');

  if (type === 'view') {
    // 30-minute deduplication window per visitor per article
    const recentDuplicate = store.analyticsEvents.some(e =>
      e.type === 'view' &&
      e.slug === cleanSlug &&
      e.visitorId === cleanVisitor &&
      (nowMs - new Date(e.timestamp).getTime()) < VIEW_DEDUP_WINDOW_MS
    );
    if (recentDuplicate) {
      const currentViews = store.articleViews[cleanSlug] ? Number(store.articleViews[cleanSlug].views || 0) : 0;
      return { recorded: false, reason: 'deduplicated_recent_view', views: currentViews };
    }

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
      language: resolvedLang,
      collection: resolvedCollection,
      timestamp: now.toISOString(),
      dayKey
    });
    writeLocalStore(store);
    return { recorded: true, views: prev + 1 };
  }

  if (type === 'read') {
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
      language: resolvedLang,
      collection: resolvedCollection,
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
  return readLocalStore().articles.sort((a, b) => String(b.publishedAt || '').localeCompare(String(a.publishedAt || '')));
}

function getPublishedArticles() {
  return readLocalStore().articles
    .filter(a => a.status === 'published')
    .sort((a, b) => String(b.publishedAt || '').localeCompare(String(a.publishedAt || '')));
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
    const collection = COLLECTIONS[payload.collection] ? payload.collection : existing.collection;
    const language = COLLECTIONS[collection].language;
    const pdfUrl = payload.pdfUrl !== undefined ? String(payload.pdfUrl).trim() : (existing.pdfUrl || '');
    const contentHtml = payload.contentHtml !== undefined ? String(payload.contentHtml) : existing.contentHtml;
    const type = ['article', 'newsletter'].includes(payload.type) ? payload.type : existing.type;

    const updated = {
      ...existing,
      title: payload.title !== undefined ? String(payload.title).trim() : existing.title,
      subtitle: payload.subtitle !== undefined ? String(payload.subtitle).trim() : existing.subtitle,
      collection,
      type,
      issueNumber: payload.issueNumber !== undefined ? String(payload.issueNumber).trim() : (existing.issueNumber || ''),
      author: payload.author !== undefined ? String(payload.author).trim() || 'Prachiti' : (existing.author || 'Prachiti'),
      language,
      category: payload.category !== undefined ? String(payload.category).trim() : existing.category,
      status: ['draft', 'published', 'archived'].includes(payload.status) ? payload.status : existing.status,
      publishedAt: payload.publishedAt || existing.publishedAt,
      coverImageUrl: payload.coverImageUrl !== undefined ? String(payload.coverImageUrl).trim() : existing.coverImageUrl,
      pdfUrl,
      excerpt: payload.excerpt !== undefined ? String(payload.excerpt).trim() : existing.excerpt,
      contentHtml,
      url: existing.builtin ? existing.url : `article.html?slug=${encodeURIComponent(existing.slug)}`,
      updatedAt: now
    };
    store.articles[idx] = updated;
    writeLocalStore(store);
    return updated;
  }

  const collection = COLLECTIONS[payload.collection]
    ? payload.collection
    : (payload.language === 'mr' ? 'marathi_notes_perspectives' : 'english_notes_perspectives');
  const language = COLLECTIONS[collection].language;
  const type = payload.type === 'newsletter' ? 'newsletter' : 'article';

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
    collection,
    type,
    issueNumber: String(payload.issueNumber || '').trim(),
    author: String(payload.author || 'Prachiti').trim() || 'Prachiti',
    language,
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
  const id = `file_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const record = {
    id,
    filename: String(filename || 'file').slice(0, 140),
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
      id: a.id,
      slug: a.slug,
      title: a.title,
      collection: a.collection,
      type: a.type,
      language: a.language,
      status: a.status,
      publishedAt: a.publishedAt,
      views: 0,
      uniqueVisitors: new Set(),
      reads: 0
    };
  });

  const byCollection = {
    english_notes_perspectives: { id: 'english_notes_perspectives', label: COLLECTIONS.english_notes_perspectives.label, views: 0, reads: 0, articles: 0 },
    marathi_notes_perspectives: { id: 'marathi_notes_perspectives', label: COLLECTIONS.marathi_notes_perspectives.label, views: 0, reads: 0, articles: 0 },
    viskatlele_savartana: { id: 'viskatlele_savartana', label: COLLECTIONS.viskatlele_savartana.label, views: 0, reads: 0, articles: 0 }
  };

  store.articles.forEach(a => {
    if (byCollection[a.collection]) byCollection[a.collection].articles += 1;
  });

  views.forEach(v => {
    if (!byArticle[v.slug]) {
      const col = v.collection || (v.language === 'mr' ? 'marathi_notes_perspectives' : 'english_notes_perspectives');
      byArticle[v.slug] = { slug: v.slug, title: v.slug, collection: col, type: 'article', language: v.language || 'en', status: 'published', publishedAt: '', views: 0, uniqueVisitors: new Set(), reads: 0 };
    }
    byArticle[v.slug].views += 1;
    byArticle[v.slug].uniqueVisitors.add(v.visitorId);
    const colKey = byArticle[v.slug].collection;
    if (byCollection[colKey]) byCollection[colKey].views += 1;
  });

  reads.forEach(r => {
    if (!byArticle[r.slug]) {
      const col = r.collection || (r.language === 'mr' ? 'marathi_notes_perspectives' : 'english_notes_perspectives');
      byArticle[r.slug] = { slug: r.slug, title: r.slug, collection: col, type: 'article', language: r.language || 'en', status: 'published', publishedAt: '', views: 0, uniqueVisitors: new Set(), reads: 0 };
    }
    byArticle[r.slug].reads += 1;
    const colKey = byArticle[r.slug].collection;
    if (byCollection[colKey]) byCollection[colKey].reads += 1;
  });

  const articleStats = Object.values(byArticle).map(item => ({
    slug: item.slug,
    title: item.title,
    collection: item.collection,
    type: item.type,
    language: item.language,
    status: item.status,
    publishedAt: item.publishedAt,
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

  const totalPublished = store.articles.filter(a => a.status === 'published').length;
  const totalDrafts = store.articles.filter(a => a.status === 'draft').length;
  const totalArchived = store.articles.filter(a => a.status === 'archived').length;
  const totalNewsletters = store.articles.filter(a => a.type === 'newsletter').length;

  const recentActivity = [...store.articles]
    .sort((a, b) => String(b.updatedAt || b.createdAt || '').localeCompare(String(a.updatedAt || a.createdAt || '')))
    .slice(0, 6)
    .map(a => ({ id: a.id, title: a.title, collection: a.collection, status: a.status, updatedAt: a.updatedAt || a.createdAt }));

  return {
    totalPublished,
    totalDrafts,
    totalArchived,
    totalNewsletters,
    totalViews: views.length,
    uniqueVisitors,
    qualifiedReads: reads.length,
    readThroughRate: views.length > 0 ? Math.round((reads.length / views.length) * 100) : 0,
    englishViews,
    marathiViews,
    totalSubscribers: store.subscribers.length,
    byCollection: Object.values(byCollection),
    monthlyTrends: Object.values(monthlyMap).sort((a, b) => a.month.localeCompare(b.month)),
    articles: articleStats,
    mostViewed: [...articleStats].sort((a, b) => b.views - a.views).slice(0, 5),
    mostRead: [...articleStats].sort((a, b) => b.reads - a.reads).slice(0, 5),
    recentActivity
  };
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
  getAnalyticsSummary
};
