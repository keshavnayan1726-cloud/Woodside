import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { hashPasscode } from './auth.js';
import {
  INITIAL_BRAND_PROFILE,
  SEED_PRODUCTS,
  SEED_PROJECTS,
  SEED_INSTAGRAM_POSTS,
  SEED_OWNER_UPDATES,
  SEED_REVIEWS,
} from './seedData.js';

/**
 * Resolve persistent storage directory from explicit env override, shared
 * WOODSIDE_STORAGE_DIR volume mount, or local workspace subdirectory.
 */
export function resolveStorageSubdir(subdir, explicitDir) {
  if (explicitDir) return path.resolve(explicitDir);
  if (process.env.WOODSIDE_STORAGE_DIR) {
    return path.join(path.resolve(process.env.WOODSIDE_STORAGE_DIR), subdir);
  }
  return path.resolve(subdir);
}

const dataDir = resolveStorageSubdir('data', process.env.DATA_DIR);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'woodside.db');
export const db = new DatabaseSync(dbPath);

db.exec(`
  PRAGMA journal_mode = WAL;

  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    subcategory TEXT DEFAULT '',
    price_label TEXT NOT NULL,
    price_min INTEGER DEFAULT 0,
    dimensions TEXT DEFAULT '',
    core_material TEXT DEFAULT '',
    finish_options TEXT DEFAULT '[]',
    hardware_brand TEXT DEFAULT '',
    warranty_years INTEGER DEFAULT 10,
    lead_time TEXT DEFAULT '21-30 Days',
    badge TEXT DEFAULT '',
    description TEXT NOT NULL,
    image_url TEXT NOT NULL,
    gallery_urls TEXT DEFAULT '[]',
    featured INTEGER DEFAULT 0,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    segment TEXT NOT NULL,
    location TEXT DEFAULT '',
    scope TEXT DEFAULT '',
    area_sqft TEXT DEFAULT '',
    description TEXT NOT NULL,
    image_url TEXT NOT NULL,
    featured INTEGER DEFAULT 0,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS instagram_posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    media_type TEXT NOT NULL DEFAULT 'reel',
    title TEXT NOT NULL,
    caption TEXT NOT NULL,
    shortcode TEXT DEFAULT '',
    instagram_url TEXT DEFAULT '',
    embed_url TEXT DEFAULT '',
    media_url TEXT NOT NULL,
    poster_url TEXT DEFAULT '',
    category_tag TEXT DEFAULT 'Studio',
    likes_label TEXT DEFAULT 'Featured',
    published_label TEXT DEFAULT '2026',
    is_featured INTEGER DEFAULT 1,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS owner_updates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    author_name TEXT NOT NULL,
    author_role TEXT NOT NULL,
    headline TEXT NOT NULL,
    story TEXT NOT NULL,
    image_url TEXT DEFAULT '',
    tag TEXT DEFAULT 'Founder Note',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    reviewer_name TEXT NOT NULL,
    rating INTEGER DEFAULT 5,
    review_date TEXT DEFAULT '',
    source TEXT DEFAULT 'Google Verified',
    comment TEXT NOT NULL,
    verified INTEGER DEFAULT 1,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS inquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    client_name TEXT NOT NULL,
    email TEXT DEFAULT '',
    phone TEXT NOT NULL,
    city TEXT DEFAULT 'Gurugram',
    project_type TEXT DEFAULT 'General Consultation',
    budget_tier TEXT DEFAULT '',
    whatsapp_opt_in INTEGER DEFAULT 1,
    message TEXT DEFAULT '',
    moodboard_items TEXT DEFAULT '[]',
    estimator_summary TEXT DEFAULT 'null',
    status TEXT DEFAULT 'New',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS newsletter_subscribers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS uploaded_assets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    filename TEXT NOT NULL,
    original_name TEXT NOT NULL,
    mime_type TEXT NOT NULL,
    size_bytes INTEGER NOT NULL,
    url TEXT NOT NULL,
    section TEXT DEFAULT 'gallery',
    caption TEXT DEFAULT '',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
`);

export function seedIfNeeded() {
  const getSetting = db.prepare('SELECT value FROM settings WHERE key = ?');
  const setSetting = db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)');

  if (!getSetting.get('owner_passcode_hash')) {
    const initialPass = process.env.WOODSIDE_OWNER_PASSCODE || 'woodside2010';
    setSetting.run('owner_passcode_hash', hashPasscode(initialPass));
  }

  if (!getSetting.get('brand_profile')) {
    setSetting.run('brand_profile', JSON.stringify(INITIAL_BRAND_PROFILE));
  } else {
    try {
      const existing = JSON.parse(getSetting.get('brand_profile').value);
      if (existing.foundersPhotoUrl === '/media/studio-design-team.jpg') {
        existing.foundersPhotoUrl = '/media/interior-heritage-arch.jpg';
        setSetting.run('brand_profile', JSON.stringify(existing));
      }
    } catch {
      // ignore invalid JSON
    }
  }

  const productCount = db.prepare('SELECT COUNT(*) AS c FROM products').get().c;
  if (productCount === 0) {
    const ins = db.prepare(`
      INSERT INTO products (
        slug, title, category, subcategory, price_label, price_min,
        dimensions, core_material, finish_options, hardware_brand,
        warranty_years, lead_time, badge, description, image_url, gallery_urls, featured
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const p of SEED_PRODUCTS) {
      ins.run(
        p.slug,
        p.title,
        p.category,
        p.subcategory,
        p.price_label,
        p.price_min,
        p.dimensions,
        p.core_material,
        JSON.stringify(p.finish_options),
        p.hardware_brand,
        p.warranty_years,
        p.lead_time,
        p.badge,
        p.description,
        p.image_url,
        JSON.stringify(p.gallery_urls),
        p.featured
      );
    }
  }

  const projectCount = db.prepare('SELECT COUNT(*) AS c FROM projects').get().c;
  if (projectCount === 0) {
    const ins = db.prepare(`
      INSERT INTO projects (title, segment, location, scope, area_sqft, description, image_url, featured)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const pr of SEED_PROJECTS) {
      ins.run(pr.title, pr.segment, pr.location, pr.scope, pr.area_sqft, pr.description, pr.image_url, pr.featured);
    }
  }

  const igCount = db.prepare('SELECT COUNT(*) AS c FROM instagram_posts').get().c;
  if (igCount === 0) {
    const ins = db.prepare(`
      INSERT INTO instagram_posts (
        media_type, title, caption, shortcode, instagram_url, embed_url,
        media_url, poster_url, category_tag, likes_label, published_label, is_featured
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const ig of SEED_INSTAGRAM_POSTS) {
      ins.run(
        ig.media_type,
        ig.title,
        ig.caption,
        ig.shortcode,
        ig.instagram_url,
        ig.embed_url,
        ig.media_url,
        ig.poster_url,
        ig.category_tag,
        ig.likes_label,
        ig.published_label,
        ig.is_featured
      );
    }
  }

  const ownerUpdatesCount = db.prepare('SELECT COUNT(*) AS c FROM owner_updates').get().c;
  if (ownerUpdatesCount === 0) {
    const ins = db.prepare(`
      INSERT INTO owner_updates (author_name, author_role, headline, story, image_url, tag)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    for (const u of SEED_OWNER_UPDATES) {
      ins.run(u.author_name, u.author_role, u.headline, u.story, u.image_url, u.tag);
    }
  }

  const reviewCount = db.prepare('SELECT COUNT(*) AS c FROM reviews').get().c;
  if (reviewCount === 0) {
    const ins = db.prepare(`
      INSERT INTO reviews (reviewer_name, rating, review_date, source, comment, verified)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    for (const r of SEED_REVIEWS) {
      ins.run(r.reviewer_name, r.rating, r.review_date, r.source, r.comment, r.verified);
    }
  }
}

seedIfNeeded();
