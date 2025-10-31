-- ============================================
-- OSIS WEBSITE DATABASE SCHEMA
-- Run this in Supabase Dashboard > SQL Editor
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- TABLES
-- ============================================

-- Settings table for dynamic site configuration
CREATE TABLE IF NOT EXISTS settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT UNIQUE NOT NULL,
  value TEXT,
  type TEXT DEFAULT 'text',
  category TEXT DEFAULT 'general',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Announcements table
CREATE TABLE IF NOT EXISTS announcements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  content TEXT,
  type TEXT DEFAULT 'info',
  is_active BOOLEAN DEFAULT true,
  priority INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Program Kerja (Proker) table
CREATE TABLE IF NOT EXISTS prokers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  goal TEXT,
  division TEXT,
  status TEXT CHECK (status IN ('Belum Dimulai', 'Sedang Berjalan', 'Selesai', 'Tertunda')) DEFAULT 'Belum Dimulai',
  start_date DATE,
  end_date DATE,
  budget_allocated INT DEFAULT 0,
  budget_spent INT DEFAULT 0,
  pic TEXT,
  is_published BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Proker images
CREATE TABLE IF NOT EXISTS proker_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  proker_id UUID REFERENCES prokers(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  caption TEXT,
  order_index INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Proker documents
CREATE TABLE IF NOT EXISTS proker_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  proker_id UUID REFERENCES prokers(id) ON DELETE CASCADE,
  document_url TEXT NOT NULL,
  document_name TEXT NOT NULL,
  document_type TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Council members
CREATE TABLE IF NOT EXISTS council_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  jabatan TEXT NOT NULL,
  kelas TEXT,
  instagram TEXT,
  email TEXT,
  photo_url TEXT,
  bio TEXT,
  order_index INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Articles/News
CREATE TABLE IF NOT EXISTS articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  content TEXT,
  excerpt TEXT,
  author TEXT,
  cover_image TEXT,
  category TEXT DEFAULT 'berita',
  tags TEXT[],
  is_published BOOLEAN DEFAULT false,
  published_at TIMESTAMPTZ,
  views INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Gallery albums
CREATE TABLE IF NOT EXISTS gallery_albums (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  cover_image TEXT,
  category TEXT,
  event_date DATE,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Gallery images
CREATE TABLE IF NOT EXISTS gallery_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  album_id UUID REFERENCES gallery_albums(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  caption TEXT,
  order_index INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Submissions
CREATE TABLE IF NOT EXISTS submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT CHECK (type IN ('proposal', 'aspirasi')) NOT NULL,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  class TEXT,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  attachment_url TEXT,
  status TEXT CHECK (status IN ('Baru', 'Diproses', 'Diterima', 'Ditolak')) DEFAULT 'Baru',
  admin_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Students
CREATE TABLE IF NOT EXISTS students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nis TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  class TEXT,
  email TEXT,
  phone TEXT,
  password_hash TEXT,
  points INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Badges
CREATE TABLE IF NOT EXISTS badges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  icon_url TEXT,
  points_required INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Student badges
CREATE TABLE IF NOT EXISTS student_badges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  badge_id UUID REFERENCES badges(id) ON DELETE CASCADE,
  earned_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(student_id, badge_id)
);

-- Events
CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  event_date TIMESTAMPTZ NOT NULL,
  end_date TIMESTAMPTZ,
  location TEXT,
  max_participants INT,
  current_participants INT DEFAULT 0,
  cover_image TEXT,
  is_registration_open BOOLEAN DEFAULT true,
  is_published BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Event registrations
CREATE TABLE IF NOT EXISTS event_registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  status TEXT CHECK (status IN ('pending', 'confirmed', 'cancelled')) DEFAULT 'pending',
  notes TEXT,
  registered_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(event_id, student_id)
);

-- Admin codes
CREATE TABLE IF NOT EXISTS admin_codes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  hashed_code TEXT NOT NULL UNIQUE,
  description TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Site statistics
CREATE TABLE IF NOT EXISTS site_stats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  date DATE UNIQUE NOT NULL DEFAULT CURRENT_DATE,
  page_views INT DEFAULT 0,
  unique_visitors INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- INDEXES
-- ============================================

CREATE INDEX IF NOT EXISTS idx_prokers_slug ON prokers(slug);
CREATE INDEX IF NOT EXISTS idx_prokers_status ON prokers(status);
CREATE INDEX IF NOT EXISTS idx_prokers_division ON prokers(division);
CREATE INDEX IF NOT EXISTS idx_articles_slug ON articles(slug);
CREATE INDEX IF NOT EXISTS idx_articles_published ON articles(is_published, published_at);
CREATE INDEX IF NOT EXISTS idx_gallery_albums_slug ON gallery_albums(slug);
CREATE INDEX IF NOT EXISTS idx_submissions_type ON submissions(type);
CREATE INDEX IF NOT EXISTS idx_submissions_status ON submissions(status);
CREATE INDEX IF NOT EXISTS idx_students_nis ON students(nis);
CREATE INDEX IF NOT EXISTS idx_events_slug ON events(slug);
CREATE INDEX IF NOT EXISTS idx_events_date ON events(event_date);

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

ALTER TABLE settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE prokers ENABLE ROW LEVEL SECURITY;
ALTER TABLE proker_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE proker_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE council_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_albums ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_codes ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_stats ENABLE ROW LEVEL SECURITY;

-- Public READ policies
CREATE POLICY "Public can read active announcements" ON announcements
  FOR SELECT USING (is_active = true);

CREATE POLICY "Public can read published prokers" ON prokers
  FOR SELECT USING (is_published = true);

CREATE POLICY "Public can read proker images" ON proker_images
  FOR SELECT USING (true);

CREATE POLICY "Public can read proker documents" ON proker_documents
  FOR SELECT USING (true);

CREATE POLICY "Public can read active council members" ON council_members
  FOR SELECT USING (is_active = true);

CREATE POLICY "Public can read published articles" ON articles
  FOR SELECT USING (is_published = true);

CREATE POLICY "Public can read gallery albums" ON gallery_albums
  FOR SELECT USING (true);

CREATE POLICY "Public can read gallery images" ON gallery_images
  FOR SELECT USING (true);

CREATE POLICY "Public can read published events" ON events
  FOR SELECT USING (is_published = true);

CREATE POLICY "Public can read badges" ON badges
  FOR SELECT USING (true);

CREATE POLICY "Public can read settings" ON settings
  FOR SELECT USING (true);

-- Public WRITE policies
CREATE POLICY "Anyone can create submissions" ON submissions
  FOR INSERT WITH CHECK (true);

-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_settings_updated_at BEFORE UPDATE ON settings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_announcements_updated_at BEFORE UPDATE ON announcements
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_prokers_updated_at BEFORE UPDATE ON prokers
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_council_members_updated_at BEFORE UPDATE ON council_members
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_articles_updated_at BEFORE UPDATE ON articles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_gallery_albums_updated_at BEFORE UPDATE ON gallery_albums
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_submissions_updated_at BEFORE UPDATE ON submissions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_students_updated_at BEFORE UPDATE ON students
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_events_updated_at BEFORE UPDATE ON events
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- SEED DATA
-- ============================================

-- Insert default settings
INSERT INTO settings (key, value, type, category) VALUES
  ('site_name', 'OSIS SMK LPPMRI 2 Kedungreja', 'text', 'general'),
  ('site_tagline', 'Bersama Membangun Generasi Unggul', 'text', 'general'),
  ('site_description', 'Website resmi OSIS SMK LPPMRI 2 Kedungreja', 'text', 'general'),
  ('primary_color', '#1E3A8A', 'text', 'appearance'),
  ('secondary_color', '#0EA5E9', 'text', 'appearance'),
  ('accent_color', '#F97316', 'text', 'appearance'),
  ('hero_video_url', '', 'text', 'general'),
  ('contact_email', 'osis@smklppmri2.sch.id', 'text', 'general'),
  ('contact_phone', '0281-1234567', 'text', 'general'),
  ('contact_address', 'Jl. Raya Kedungreja, Cilacap, Jawa Tengah', 'text', 'general'),
  ('instagram_url', 'https://instagram.com/osis.smklppmri2', 'text', 'general'),
  ('facebook_url', '', 'text', 'general'),
  ('youtube_url', '', 'text', 'general')
ON CONFLICT (key) DO NOTHING;

-- Insert sample badges
INSERT INTO badges (name, description, icon_url, points_required) VALUES
  ('Pendatang Baru', 'Bergabung dengan sistem OSIS', '🎉', 0),
  ('Partisipan Aktif', 'Mengikuti 3 kegiatan OSIS', '⭐', 30),
  ('Kontributor', 'Memberikan 5 aspirasi', '💡', 50),
  ('Pemimpin', 'Mengikuti 10 kegiatan dan memberikan 10 aspirasi', '👑', 100)
ON CONFLICT DO NOTHING;

-- Insert sample announcement
INSERT INTO announcements (title, content, type, priority) VALUES
  ('Selamat Datang di Website OSIS!', 'Website resmi OSIS SMK LPPMRI 2 Kedungreja telah diluncurkan. Pantau terus informasi dan kegiatan terbaru dari kami!', 'info', 10)
ON CONFLICT DO NOTHING;

-- NOTE: Insert admin code hash manually after generating with bcrypt
-- Example: INSERT INTO admin_codes (hashed_code, description) VALUES ('$2a$10$...', 'Main Admin');
