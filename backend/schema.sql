CREATE TABLE IF NOT EXISTS posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE,
  title TEXT,
  excerpt TEXT,
  content TEXT,
  author_name TEXT,
  date TEXT,
  read_time TEXT,
  category TEXT,
  image TEXT,
  featured INTEGER DEFAULT 0,
  status TEXT DEFAULT 'draft',
  tags TEXT,
  views INTEGER DEFAULT 0,
  meta_title TEXT,
  meta_description TEXT,
  created_at TEXT
);

CREATE TABLE IF NOT EXISTS comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  post_id INTEGER,
  author_name TEXT,
  author_email TEXT,
  content TEXT,
  status TEXT DEFAULT 'pending',
  created_at TEXT,
  FOREIGN KEY(post_id) REFERENCES posts(id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  email TEXT,
  phone TEXT,
  message TEXT,
  status TEXT DEFAULT 'new',
  created_at TEXT
);
CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT,
  amount REAL,
  product_id TEXT,
  reference TEXT,
  status TEXT,
  created_at TEXT
);
CREATE TABLE IF NOT EXISTS case_studies (
  id TEXT PRIMARY KEY,
  title TEXT,
  category TEXT,
  description TEXT,
  long_description TEXT,
  client TEXT,
  duration TEXT,
  budget TEXT,
  live_url TEXT,
  github_url TEXT,
  color TEXT,
  icon_name TEXT,
  technologies TEXT,
  features TEXT,
  results TEXT,
  comparison TEXT,
  images TEXT,
  featured INTEGER DEFAULT 0,
  status TEXT DEFAULT 'published',
  created_at TEXT
);

CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  slug TEXT UNIQUE,
  price REAL,
  description TEXT,
  short_description TEXT,
  file_url TEXT,
  category TEXT,
  images TEXT,
  status TEXT DEFAULT 'published',
  featured INTEGER DEFAULT 0,
  meta_title TEXT,
  meta_description TEXT,
  deliverables TEXT,
  tech_stack TEXT,
  file_structure TEXT,
  faqs TEXT,
  created_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_posts_status ON posts(status);
CREATE INDEX IF NOT EXISTS idx_posts_category ON posts(category);
CREATE INDEX IF NOT EXISTS idx_comments_post_id ON comments(post_id);
CREATE INDEX IF NOT EXISTS idx_comments_status ON comments(status);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_orders_reference ON orders(reference);
