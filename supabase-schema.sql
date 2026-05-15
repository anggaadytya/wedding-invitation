-- ============================================
-- SUPABASE SQL SCHEMA
-- Jalankan query ini di Supabase SQL Editor
-- ============================================

-- Tabel untuk ucapan selamat dari tamu
CREATE TABLE wedding_wishes (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  message TEXT NOT NULL,
  attendance VARCHAR(20) DEFAULT 'hadir' CHECK (attendance IN ('hadir', 'tidak_hadir', 'mungkin')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Aktifkan Row Level Security
ALTER TABLE wedding_wishes ENABLE ROW LEVEL SECURITY;

-- Policy: siapa saja bisa membaca ucapan
CREATE POLICY "Anyone can read wishes" ON wedding_wishes
  FOR SELECT USING (true);

-- Policy: siapa saja bisa menambah ucapan
CREATE POLICY "Anyone can insert wishes" ON wedding_wishes
  FOR INSERT WITH CHECK (true);

-- Tabel untuk konfirmasi hadiah (opsional)
CREATE TABLE gift_confirmations (
  id BIGSERIAL PRIMARY KEY,
  sender_name VARCHAR(100) NOT NULL,
  bank_name VARCHAR(50),
  amount VARCHAR(50),
  message TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE gift_confirmations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert gift confirmation" ON gift_confirmations
  FOR INSERT WITH CHECK (true);