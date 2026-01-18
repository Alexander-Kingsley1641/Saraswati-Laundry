CREATE DATABASE IF NOT EXISTS saraswati_laundry;
USE saraswati_laundry;

-- USERS
CREATE TABLE users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  nama VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE,
  no_hp VARCHAR(20) UNIQUE,
  role ENUM('user','admin','owner') NOT NULL,
  admin_role ENUM('washing','iron','cashier') NULL,
  password_hash TEXT NOT NULL,
  aktif BOOLEAN DEFAULT TRUE,
  dibuat_pada TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- LAUNDRY ITEMS
CREATE TABLE laundry_items (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  dibuat_oleh BIGINT NOT NULL,
  status ENUM('pending','washing','iron','done') DEFAULT 'pending',
  total_harga DECIMAL(12,2) DEFAULT 0,
  catatan TEXT,
  dibuat_pada TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (dibuat_oleh) REFERENCES users(id)
);

-- DETAIL LAUNDRY
CREATE TABLE laundry_item_detail (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  laundry_item_id BIGINT NOT NULL,
  jenis_layanan VARCHAR(50),
  berat_kg DECIMAL(5,2),
  harga DECIMAL(12,2),
  FOREIGN KEY (laundry_item_id)
    REFERENCES laundry_items(id)
    ON DELETE CASCADE
);

-- PEMBAYARAN
CREATE TABLE pembayaran (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  laundry_item_id BIGINT NOT NULL,
  metode ENUM('cash','transfer','ewallet','qris') NOT NULL,
  status ENUM('pending','menunggu_pembayaran','lunas','gagal','kadaluarsa') DEFAULT 'pending',
  total_bayar DECIMAL(12,2) NOT NULL,
  email_pembayaran VARCHAR(100),
  dibuat_pada TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  dibayar_pada TIMESTAMP NULL,
  FOREIGN KEY (laundry_item_id) REFERENCES laundry_items(id)
);

-- QRIS
CREATE TABLE pembayaran_qris (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  pembayaran_id BIGINT NOT NULL,
  provider VARCHAR(50),
  reference_id VARCHAR(100),
  qr_string TEXT NOT NULL,
  qr_url TEXT,
  expired_pada TIMESTAMP,
  status ENUM('menunggu','dibayar','kadaluarsa','gagal') DEFAULT 'menunggu',
  dibuat_pada TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  diperbarui_pada TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (pembayaran_id)
    REFERENCES pembayaran(id)
    ON DELETE CASCADE
);

-- REQUEST DELETE (ADMIN → OWNER)
CREATE TABLE permintaan_hapus_laundry (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  laundry_item_id BIGINT NOT NULL,
  diminta_oleh BIGINT NOT NULL,
  status ENUM('menunggu','disetujui','ditolak') DEFAULT 'menunggu',
  alasan TEXT,
  diproses_oleh BIGINT NULL,
  diproses_pada TIMESTAMP NULL,
  FOREIGN KEY (laundry_item_id) REFERENCES laundry_items(id),
  FOREIGN KEY (diminta_oleh) REFERENCES users(id),
  FOREIGN KEY (diproses_oleh) REFERENCES users(id)
);
