import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import compression from 'compression';
import multer from 'multer';
import { db, resolveStorageSubdir } from './db.js';
import { MATERIAL_PARTNERS } from './seedData.js';
import { createSessionToken, hashPasscode, requireOwner, verifyPasscode, verifySessionToken } from './auth.js';

const app = express();
app.set('trust proxy', 1);
const PORT = Number(process.env.PORT || 4000);

const uploadsDir = resolveStorageSubdir('uploads', process.env.UPLOADS_DIR);
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

app.use(compression());
app.use(express.json({ limit: '5mb' }));

// Security & cache headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Serve uploaded photos/videos cleanly
app.use(
  '/uploads',
  express.static(uploadsDir, {
    maxAge: '7d',
    etag: true,
  })
);

// Serve static media if running standalone server
const publicMediaDir = path.resolve('public', 'media');
if (fs.existsSync(publicMediaDir)) {
  app.use('/media', express.static(publicMediaDir, { maxAge: '7d', etag: true }));
}

const ALLOWED_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.mp4', '.webm', '.mov']);

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    const base = path
      .basename(file.originalname || 'upload', ext)
      .replace(/[^a-zA-Z0-9_-]/g, '-')
      .slice(0, 48);
    cb(null, `${Date.now()}-${base}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 40 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    if (!ALLOWED_EXTS.has(ext)) {
      return cb(new Error('Unsupported file format. Please upload JPG, PNG, WEBP, MP4, MOV, or WEBM.'));
    }
    return cb(null, true);
  },
});

function parseJsonSafe(val, fallback) {
  try {
    return typeof val === 'string' ? JSON.parse(val) : val ?? fallback;
  } catch {
    return fallback;
  }
}

function formatProduct(row) {
  return {
    ...row,
    finish_options: parseJsonSafe(row.finish_options, []),
    gallery_urls: parseJsonSafe(row.gallery_urls, []),
  };
}

function slugify(str) {
  return `${String(str || 'piece')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 50)}-${Date.now().toString(36)}`;
}

function parseInstagramUrl(rawUrl) {
  if (!rawUrl) return { shortcode: '', embedUrl: '', mediaType: 'photo' };
  const match = String(rawUrl).match(/instagram\.com\/(?:[^/]+\/)?(reel|reels|p|tv)\/([A-Za-z0-9_-]+)/i);
  if (!match) return { shortcode: '', embedUrl: '', mediaType: 'photo' };
  const kind = match[1].toLowerCase().startsWith('reel') ? 'reel' : 'p';
  const code = match[2];
  return {
    shortcode: code,
    embedUrl: `https://www.instagram.com/${kind}/${code}/embed/captioned/`,
    mediaType: kind === 'reel' ? 'reel' : 'photo',
  };
}

// ---------- PUBLIC ENDPOINTS ----------

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, brand: 'Woodside Habitat', timestamp: new Date().toISOString() });
});

app.get('/api/bootstrap', (_req, res) => {
  const brandRow = db.prepare('SELECT value FROM settings WHERE key = ?').get('brand_profile');
  const brandProfile = parseJsonSafe(brandRow?.value, {});
  const products = db.prepare('SELECT * FROM products ORDER BY featured DESC, id DESC').all().map(formatProduct);
  const projects = db.prepare('SELECT * FROM projects ORDER BY featured DESC, id DESC').all();
  const instagramPosts = db.prepare('SELECT * FROM instagram_posts ORDER BY is_featured DESC, id DESC').all();
  const ownerUpdates = db.prepare('SELECT * FROM owner_updates ORDER BY id DESC').all();
  const reviews = db.prepare('SELECT * FROM reviews ORDER BY id DESC').all();
  const galleryAssets = db.prepare('SELECT * FROM uploaded_assets ORDER BY id DESC').all();

  res.json({
    brandProfile,
    materialPartners: MATERIAL_PARTNERS,
    products,
    projects,
    instagramPosts,
    ownerUpdates,
    reviews,
    galleryAssets,
  });
});

app.get('/api/products', (req, res) => {
  const { category, q } = req.query;
  let rows = db.prepare('SELECT * FROM products ORDER BY featured DESC, id DESC').all().map(formatProduct);
  if (category && category !== 'All') {
    rows = rows.filter((p) => p.category.toLowerCase() === String(category).toLowerCase());
  }
  if (q) {
    const term = String(q).toLowerCase();
    rows = rows.filter(
      (p) =>
        p.title.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term) ||
        p.core_material.toLowerCase().includes(term)
    );
  }
  res.json({ products: rows });
});

app.post('/api/inquiries', (req, res) => {
  const {
    client_name,
    email = '',
    phone,
    city = 'Gurugram',
    project_type = 'General Consultation',
    budget_tier = '',
    whatsapp_opt_in = true,
    message = '',
    moodboard_items = [],
    estimator_summary = null,
  } = req.body || {};

  if (!client_name || !phone) {
    return res.status(400).json({ error: 'Name and phone number are required.' });
  }

  const stmt = db.prepare(`
    INSERT INTO inquiries (
      client_name, email, phone, city, project_type, budget_tier,
      whatsapp_opt_in, message, moodboard_items, estimator_summary
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const info = stmt.run(
    String(client_name).trim(),
    String(email).trim(),
    String(phone).trim(),
    String(city).trim(),
    String(project_type).trim(),
    String(budget_tier).trim(),
    whatsapp_opt_in ? 1 : 0,
    String(message).trim(),
    JSON.stringify(Array.isArray(moodboard_items) ? moodboard_items : []),
    JSON.stringify(estimator_summary ?? null)
  );

  res.status(201).json({
    ok: true,
    inquiryId: Number(info.lastInsertRowid),
    message: 'Thank you. Our senior design concierge will connect within 4 business hours.',
  });
});

app.post('/api/newsletter', (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  db.prepare('INSERT OR IGNORE INTO newsletter_subscribers (email) VALUES (?)').run(email);
  res.status(201).json({ ok: true, message: 'Welcome to the Woodside Habitat Design Journal.' });
});

// ---------- OWNER AUTHENTICATION ----------

app.post('/api/owner/login', (req, res) => {
  const passcode = String(req.body?.passcode || '');
  const row = db.prepare('SELECT value FROM settings WHERE key = ?').get('owner_passcode_hash');
  if (!verifyPasscode(passcode, row?.value)) {
    return res.status(401).json({ error: 'Incorrect Owner Studio passcode.' });
  }
  const token = createSessionToken({ role: 'owner' });
  res.json({ ok: true, token });
});

app.get('/api/owner/session', (req, res) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  const session = verifySessionToken(token);
  res.json({ authenticated: Boolean(session && session.role === 'owner') });
});

app.post('/api/owner/passcode', requireOwner, (req, res) => {
  const newPasscode = String(req.body?.newPasscode || '').trim();
  if (newPasscode.length < 6) {
    return res.status(400).json({ error: 'New passcode must be at least 6 characters.' });
  }
  db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)').run(
    'owner_passcode_hash',
    hashPasscode(newPasscode)
  );
  res.json({ ok: true, message: 'Owner passcode updated.' });
});

// ---------- OWNER CMS & MEDIA UPLOAD ENDPOINTS ----------

app.post('/api/owner/upload', requireOwner, upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No media file received.' });
  }
  const section = String(req.body?.section || 'gallery').trim();
  const caption = String(req.body?.caption || '').trim();
  const publicUrl = `/uploads/${req.file.filename}`;

  const info = db
    .prepare(
      `INSERT INTO uploaded_assets (filename, original_name, mime_type, size_bytes, url, section, caption)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
    .run(req.file.filename, req.file.originalname, req.file.mimetype, req.file.size, publicUrl, section, caption);

  res.status(201).json({
    ok: true,
    asset: {
      id: Number(info.lastInsertRowid),
      filename: req.file.filename,
      original_name: req.file.originalname,
      mime_type: req.file.mimetype,
      size_bytes: req.file.size,
      url: publicUrl,
      section,
      caption,
    },
  });
});

app.delete('/api/owner/uploads/:id', requireOwner, (req, res) => {
  const id = Number(req.params.id);
  const row = db.prepare('SELECT * FROM uploaded_assets WHERE id = ?').get(id);
  if (!row) return res.status(404).json({ error: 'Asset not found' });
  const target = path.join(uploadsDir, row.filename);
  if (fs.existsSync(target)) {
    fs.unlinkSync(target);
  }
  db.prepare('DELETE FROM uploaded_assets WHERE id = ?').run(id);
  res.json({ ok: true });
});

app.put('/api/owner/brand-profile', requireOwner, (req, res) => {
  const currentRow = db.prepare('SELECT value FROM settings WHERE key = ?').get('brand_profile');
  const current = parseJsonSafe(currentRow?.value, {});
  const merged = { ...current, ...(req.body || {}) };
  db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)').run('brand_profile', JSON.stringify(merged));
  res.json({ ok: true, brandProfile: merged });
});

app.post('/api/owner/products', requireOwner, (req, res) => {
  const b = req.body || {};
  if (!b.title || !b.category || !b.image_url) {
    return res.status(400).json({ error: 'Title, category, and photo URL are required.' });
  }
  const slug = slugify(b.title);
  const finishArr = Array.isArray(b.finish_options)
    ? b.finish_options
    : String(b.finish_options || 'Custom Matte PU, Natural Veneer')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

  const info = db
    .prepare(
      `INSERT INTO products (
        slug, title, category, subcategory, price_label, price_min,
        dimensions, core_material, finish_options, hardware_brand,
        warranty_years, lead_time, badge, description, image_url, gallery_urls, featured
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      slug,
      String(b.title).trim(),
      String(b.category).trim(),
      String(b.subcategory || b.category).trim(),
      String(b.price_label || 'Custom Quote').trim(),
      Number(b.price_min || 0),
      String(b.dimensions || 'Made to Measure').trim(),
      String(b.core_material || 'CenturyPly BWP + Seasoned Timber').trim(),
      JSON.stringify(finishArr),
      String(b.hardware_brand || 'Hettich Soft-Close').trim(),
      Number(b.warranty_years || 10),
      String(b.lead_time || '21–30 Days').trim(),
      String(b.badge || 'New Studio Arrival').trim(),
      String(b.description || 'Crafted in-house at our 50,000 sq. ft. Gurugram factory.').trim(),
      String(b.image_url).trim(),
      JSON.stringify([String(b.image_url).trim()]),
      b.featured ? 1 : 0
    );

  const created = db.prepare('SELECT * FROM products WHERE id = ?').get(Number(info.lastInsertRowid));
  res.status(201).json({ ok: true, product: formatProduct(created) });
});

app.delete('/api/owner/products/:id', requireOwner, (req, res) => {
  db.prepare('DELETE FROM products WHERE id = ?').run(Number(req.params.id));
  res.json({ ok: true });
});

app.post('/api/owner/projects', requireOwner, (req, res) => {
  const b = req.body || {};
  if (!b.title || !b.image_url) {
    return res.status(400).json({ error: 'Project title and image are required.' });
  }
  const info = db
    .prepare(
      `INSERT INTO projects (title, segment, location, scope, area_sqft, description, image_url, featured)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      String(b.title).trim(),
      String(b.segment || 'Residential').trim(),
      String(b.location || 'Gurugram NCR').trim(),
      String(b.scope || 'Turnkey Interiors & Bespoke Furniture').trim(),
      String(b.area_sqft || 'Custom').trim(),
      String(b.description || '').trim(),
      String(b.image_url).trim(),
      b.featured ? 1 : 0
    );
  const created = db.prepare('SELECT * FROM projects WHERE id = ?').get(Number(info.lastInsertRowid));
  res.status(201).json({ ok: true, project: created });
});

app.delete('/api/owner/projects/:id', requireOwner, (req, res) => {
  db.prepare('DELETE FROM projects WHERE id = ?').run(Number(req.params.id));
  res.json({ ok: true });
});

app.post('/api/owner/instagram', requireOwner, (req, res) => {
  const b = req.body || {};
  const parsed = parseInstagramUrl(b.instagram_url);
  const mediaType = b.media_type || parsed.mediaType || 'photo';
  if (!b.title || (!b.media_url && !b.instagram_url)) {
    return res.status(400).json({ error: 'Post title and either a media upload or Instagram URL are required.' });
  }
  const info = db
    .prepare(
      `INSERT INTO instagram_posts (
        media_type, title, caption, shortcode, instagram_url, embed_url,
        media_url, poster_url, category_tag, likes_label, published_label, is_featured
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      mediaType,
      String(b.title).trim(),
      String(b.caption || '').trim(),
      parsed.shortcode,
      String(b.instagram_url || 'https://www.instagram.com/woodsideluxurykitchenwardrobe/').trim(),
      parsed.embedUrl,
      String(b.media_url || b.poster_url || '/media/luxury-modular-kitchen.jpg').trim(),
      String(b.poster_url || b.media_url || '/media/luxury-modular-kitchen.jpg').trim(),
      String(b.category_tag || 'Owner Showcase').trim(),
      String(b.likes_label || 'New Post').trim(),
      String(b.published_label || 'Just Added').trim(),
      1
    );
  const created = db.prepare('SELECT * FROM instagram_posts WHERE id = ?').get(Number(info.lastInsertRowid));
  res.status(201).json({ ok: true, post: created });
});

app.delete('/api/owner/instagram/:id', requireOwner, (req, res) => {
  db.prepare('DELETE FROM instagram_posts WHERE id = ?').run(Number(req.params.id));
  res.json({ ok: true });
});

app.post('/api/owner/updates', requireOwner, (req, res) => {
  const b = req.body || {};
  if (!b.headline || !b.story) {
    return res.status(400).json({ error: 'Headline and story are required.' });
  }
  const info = db
    .prepare(
      `INSERT INTO owner_updates (author_name, author_role, headline, story, image_url, tag)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
    .run(
      String(b.author_name || 'Priyansh & Deepali').trim(),
      String(b.author_role || 'Founders, Woodside Habitat').trim(),
      String(b.headline).trim(),
      String(b.story).trim(),
      String(b.image_url || '/media/interior-heritage-arch.jpg').trim(),
      String(b.tag || 'Owner Update').trim()
    );
  const created = db.prepare('SELECT * FROM owner_updates WHERE id = ?').get(Number(info.lastInsertRowid));
  res.status(201).json({ ok: true, update: created });
});

app.delete('/api/owner/updates/:id', requireOwner, (req, res) => {
  db.prepare('DELETE FROM owner_updates WHERE id = ?').run(Number(req.params.id));
  res.json({ ok: true });
});

app.get('/api/owner/inquiries', requireOwner, (_req, res) => {
  const rows = db.prepare('SELECT * FROM inquiries ORDER BY id DESC').all();
  res.json({
    inquiries: rows.map((r) => ({
      ...r,
      moodboard_items: parseJsonSafe(r.moodboard_items, []),
      estimator_summary: parseJsonSafe(r.estimator_summary, null),
    })),
  });
});

app.patch('/api/owner/inquiries/:id', requireOwner, (req, res) => {
  const status = String(req.body?.status || 'New').trim();
  db.prepare('UPDATE inquiries SET status = ? WHERE id = ?').run(status, Number(req.params.id));
  res.json({ ok: true });
});

// Serve built production frontend when dist exists
const distDir = path.resolve('dist');
if (fs.existsSync(distDir)) {
  app.use(
    express.static(distDir, {
      maxAge: '1d',
      etag: true,
      setHeaders: (res, filePath) => {
        if (filePath.endsWith('.html')) {
          res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        }
      },
    })
  );
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) return next();
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

// Multer & global error handling
app.use((err, _req, res, _next) => {
  console.error('Server error:', err);
  res.status(400).json({ error: err.message || 'Server error' });
});

app.listen(PORT, () => {
  console.log(`Woodside Habitat backend running at http://localhost:${PORT}`);
});
