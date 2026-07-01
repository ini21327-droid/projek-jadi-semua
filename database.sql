-- SIM Perkebunan Database Schema & Initial Seeds
-- Suitable for MySQL / MariaDB (e.g. phpMyAdmin in XAMPP)

CREATE DATABASE IF NOT EXISTS `sim_perkebunan` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `sim_perkebunan`;

-- 1. Table: users
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(50) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `role` VARCHAR(50) NOT NULL,
  `name` VARCHAR(100) NOT NULL,
  `title` VARCHAR(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `users` (`username`, `password`, `role`, `name`, `title`) VALUES
('admin', 'admin123', 'Admin', 'Administrator', 'System Administrator'),
('mandor', 'mandor123', 'Mandor', 'Wana', 'Mandor Lapangan'),
('gudang', 'gudang123', 'Staff Gudang', 'Agus Setiawan', 'Logistics Specialist'),
('keuangan', 'keuangan123', 'Bagian Keuangan', 'Dwi Cahyono', 'Finance Manager'),
('manajer', 'manajer123', 'Manajer', 'Ahmad Suherman', 'Estate Director'),
('karyawan', 'karyawan123', 'Karyawan', 'Dio Tri Firnanda', 'Harvester Lapangan'),
('zikri', 'zikri123', 'Admin', 'M. Zikri', 'Staf Administrasi'),
('rudi', 'rudi123', 'Karyawan', 'Rudi Hermawan', 'Driver Logistik'),
('dedi', 'dedi123', 'Karyawan', 'Dedi Fauzi', 'Pemanen Karet'),
('ani', 'ani123', 'Staff Gudang', 'Ani Rahayu', 'Staf Gudang');


-- 2. Table: karyawan
DROP TABLE IF EXISTS `karyawan`;
CREATE TABLE `karyawan` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `kode` VARCHAR(20) NOT NULL UNIQUE,
  `nama` VARCHAR(100) NOT NULL,
  `jabatan` VARCHAR(50) NOT NULL,
  `bagian` VARCHAR(50) NOT NULL,
  `status` VARCHAR(20) NOT NULL DEFAULT 'AKTIF',
  `masa_kerja` VARCHAR(50) NOT NULL,
  `gaji` DECIMAL(15, 2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `karyawan` (`kode`, `nama`, `jabatan`, `bagian`, `status`, `masa_kerja`, `gaji`) VALUES
('EMP-00124', 'Dio Tri Firnanda', 'Harvester', 'Lapangan', 'AKTIF', '3 Tahun', 4500000.00),
('EMP-00125', 'M. Zikri', 'Staf Administrasi', 'Admin', 'AKTIF', '1.5 Tahun', 4200000.00),
('EMP-00128', 'Rudi Hermawan', 'Driver Logistik', 'Logistik', 'AKTIF', '5 Tahun', 4800000.00),
('EMP-00132', 'Dedi Fauzi', 'Pemanen Karet', 'Lapangan', 'CUTI', '2 Tahun', 4000000.00),
('EMP-00140', 'Ani Rahayu', 'Staf Gudang', 'Logistik', 'AKTIF', '8 Bulan', 3800000.00);


-- 3. Table: lahan
DROP TABLE IF EXISTS `lahan`;
CREATE TABLE `lahan` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `kode` VARCHAR(20) NOT NULL UNIQUE,
  `nama` VARCHAR(100) NOT NULL,
  `luas` DECIMAL(10, 2) NOT NULL,
  `yield` DECIMAL(5, 2) NOT NULL DEFAULT 0.00,
  `status` VARCHAR(20) NOT NULL DEFAULT 'PRODUCTIVE',
  `phase` TEXT DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `lahan` (`kode`, `nama`, `luas`, `yield`, `status`, `phase`) VALUES
('BLK-A01', 'Blok A: Utara Utama', 24.50, 98.20, 'PRODUCTIVE', 'Fase panen aktif. Kelembaban optimal.'),
('BLK-A02', 'Blok A-02: Utara Barat', 18.20, 92.50, 'PRODUCTIVE', 'Tahap pemeliharaan tanaman muda.'),
('BLK-B12', 'Blok B: Lembah Barat', 32.00, 45.10, 'RESTING', 'Periode pemulihan tanah setelah panen.'),
('BLK-C04', 'Blok C: Lereng Selatan', 12.80, 0.00, 'IN-PREPARATION', 'Pembersihan lahan dan irigasi baru.');


-- 4. Table: panen
DROP TABLE IF EXISTS `panen`;
CREATE TABLE `panen` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `waktu` DATETIME NOT NULL,
  `blok` VARCHAR(20) NOT NULL,
  `komoditas` VARCHAR(50) NOT NULL,
  `berat` INT NOT NULL,
  `status` VARCHAR(20) NOT NULL DEFAULT 'PENDING',
  `mandor` VARCHAR(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `panen` (`waktu`, `blok`, `komoditas`, `berat`, `status`, `mandor`) VALUES
('2026-06-24 08:30:00', 'BLK-A01', 'Kelapa Sawit', 1240, 'VERIFIED', 'mandor'),
('2026-06-24 09:15:00', 'BLK-A02', 'Kelapa Sawit', 985, 'VERIFIED', 'mandor'),
('2026-06-23 10:05:00', 'BLK-B12', 'Karet', 420, 'PENDING', 'mandor');


-- 5. Table: absensi
DROP TABLE IF EXISTS `absensi`;
CREATE TABLE `absensi` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `tanggal` DATE NOT NULL,
  `username` VARCHAR(50) NOT NULL,
  `nama` VARCHAR(100) NOT NULL,
  `check_in` VARCHAR(20) DEFAULT NULL,
  `check_out` VARCHAR(20) DEFAULT NULL,
  `status` VARCHAR(20) NOT NULL DEFAULT 'HADIR'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `absensi` (`tanggal`, `username`, `nama`, `check_in`, `check_out`, `status`) VALUES
('2026-06-24', 'karyawan', 'Dio Tri Firnanda', '06:45 AM', '04:30 PM', 'HADIR'),
('2026-06-24', 'mandor', 'Wana', '06:30 AM', '--:--', 'HADIR'),
('2026-06-23', 'karyawan', 'Dio Tri Firnanda', '06:50 AM', '04:35 PM', 'HADIR');


-- 6. Table: gudang
DROP TABLE IF EXISTS `gudang`;
CREATE TABLE `gudang` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `kode` VARCHAR(20) NOT NULL UNIQUE,
  `nama` VARCHAR(100) NOT NULL,
  `kategori` VARCHAR(50) NOT NULL,
  `stok` INT NOT NULL DEFAULT 0,
  `satuan` VARCHAR(20) NOT NULL,
  `status` VARCHAR(20) NOT NULL DEFAULT 'AMAN'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `gudang` (`kode`, `nama`, `kategori`, `stok`, `satuan`, `status`) VALUES
('BRG-001', 'Pupuk NPK Mutiara', 'Fertilizer', 2450, 'Kg', 'AMAN'),
('BRG-002', 'Egrek Sawit Pro', 'Tools', 128, 'Unit', 'AMAN'),
('BRG-003', 'Urea Petrokimia', 'Fertilizer', 15, 'Kg', 'KRITIS'),
('BRG-004', 'Bibit Karet Unggul', 'Seeds', 500, 'Polibag', 'AMAN'),
('BRG-005', 'Bibit Sawit Unggul', 'Seeds', 1500, 'Polibag', 'AMAN');


-- 7. Table: riwayat_barang_masuk
DROP TABLE IF EXISTS `riwayat_barang_masuk`;
CREATE TABLE `riwayat_barang_masuk` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `tanggal` DATETIME NOT NULL,
  `kode` VARCHAR(20) NOT NULL,
  `nama` VARCHAR(100) NOT NULL,
  `jumlah` INT NOT NULL,
  `satuan` VARCHAR(20) NOT NULL,
  `pic` VARCHAR(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `riwayat_barang_masuk` (`tanggal`, `kode`, `nama`, `jumlah`, `satuan`, `pic`) VALUES
('2026-06-24 08:00:00', 'BRG-001', 'Pupuk NPK Mutiara', 500, 'Kg', 'Agus Setiawan'),
('2026-06-24 10:30:00', 'BRG-005', 'Bibit Sawit Unggul', 200, 'Polibag', 'Agus Setiawan'),
('2026-06-23 14:15:00', 'BRG-002', 'Egrek Sawit Pro', 20, 'Unit', 'Agus Setiawan');


-- 8. Table: riwayat_barang_keluar
DROP TABLE IF EXISTS `riwayat_barang_keluar`;
CREATE TABLE `riwayat_barang_keluar` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `tanggal` DATETIME NOT NULL,
  `kode` VARCHAR(20) NOT NULL,
  `nama` VARCHAR(100) NOT NULL,
  `jumlah` INT NOT NULL,
  `satuan` VARCHAR(20) NOT NULL,
  `penerima` VARCHAR(100) NOT NULL,
  `pic` VARCHAR(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `riwayat_barang_keluar` (`tanggal`, `kode`, `nama`, `jumlah`, `satuan`, `penerima`, `pic`) VALUES
('2026-06-24 09:15:00', 'BRG-001', 'Pupuk NPK Mutiara', 150, 'Kg', 'Dio Tri Firnanda', 'Agus Setiawan'),
('2026-06-24 11:00:00', 'BRG-002', 'Egrek Sawit Pro', 5, 'Unit', 'Rudi Hermawan', 'Agus Setiawan'),
('2026-06-23 16:30:00', 'BRG-004', 'Bibit Karet Unggul', 50, 'Polibag', 'Dedi Fauzi', 'Agus Setiawan');


-- 9. Table: distribusi
DROP TABLE IF EXISTS `distribusi`;
CREATE TABLE `distribusi` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `kode` VARCHAR(20) NOT NULL UNIQUE,
  `kendaraan` VARCHAR(20) NOT NULL,
  `driver` VARCHAR(100) NOT NULL,
  `tujuan` VARCHAR(100) NOT NULL,
  `volume` VARCHAR(50) NOT NULL,
  `status` VARCHAR(20) NOT NULL DEFAULT 'DIKEMAS',
  `komoditas` VARCHAR(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `distribusi` (`kode`, `kendaraan`, `driver`, `tujuan`, `volume`, `status`, `komoditas`) VALUES
('#TRX-8821', 'TRK-A102', 'Sumarno', 'Pabrik CPO Sentral', '12 Ton', 'DIJALAN', 'Kelapa Sawit'),
('#TRX-8819', 'TRK-C042', 'Andi Wijaya', 'Gudang Penampung B', '4.5 Ton', 'DIKEMAS', 'Karet'),
('#TRX-8815', 'TRK-B211', 'Bambang S.', 'Port Ekspor Tanjung Mas', '15.5 Ton', 'SAMPAI', 'Kelapa Sawit');


-- 10. Table: keuangan
DROP TABLE IF EXISTS `keuangan`;
CREATE TABLE `keuangan` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `tanggal` DATE NOT NULL,
  `tipe` VARCHAR(10) NOT NULL,
  `deskripsi` VARCHAR(255) NOT NULL,
  `nominal` DECIMAL(15, 2) NOT NULL,
  `status` VARCHAR(20) NOT NULL DEFAULT 'PENDING'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `keuangan` (`tanggal`, `tipe`, `deskripsi`, `nominal`, `status`) VALUES
('2026-06-24', 'Kredit', 'Penjualan CPO Kontrak A1', 145000000.00, 'VERIFIED'),
('2026-06-23', 'Debit', 'Pembelian Pupuk Restock', 12500000.00, 'VERIFIED'),
('2026-06-22', 'Kredit', 'Penjualan Karet Mentah 5 Ton', 45000000.00, 'VERIFIED'),
('2026-06-21', 'Debit', 'Biaya Servis Traktor Lapangan', 5400000.00, 'VERIFIED');


-- 11. Table: jadwal
DROP TABLE IF EXISTS `jadwal`;
CREATE TABLE `jadwal` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `hari` VARCHAR(50) NOT NULL,
  `shift` VARCHAR(50) NOT NULL,
  `jam` VARCHAR(50) NOT NULL,
  `aktivitas` VARCHAR(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `jadwal` (`hari`, `shift`, `jam`, `aktivitas`) VALUES
('Senin - Sabtu', 'Shift Pagi', '07:00 - 15:00', 'Panen & Pemeliharaan Blok A'),
('Senin - Sabtu', 'Shift Sore', '15:00 - 23:00', 'Patroli Keamanan & Irigasi');


-- 12. Table: tugas
DROP TABLE IF EXISTS `tugas`;
CREATE TABLE `tugas` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `tanggal` DATE NOT NULL,
  `nama` VARCHAR(100) NOT NULL,
  `tugas` VARCHAR(255) NOT NULL,
  `target` VARCHAR(50) NOT NULL,
  `status` VARCHAR(20) NOT NULL DEFAULT 'PROSES'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `tugas` (`tanggal`, `nama`, `tugas`, `target`, `status`) VALUES
('2026-06-24', 'Dio Tri Firnanda', 'Pemanenan Sektor 1 Blok A01', '1.5 Ton', 'PROSES'),
('2026-06-24', 'Rudi Hermawan', 'Pengiriman Hasil Bumi ke Pabrik', '2 Rit', 'SELESAI');


-- 13. Table: target
DROP TABLE IF EXISTS `target`;
CREATE TABLE `target` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `tanggal` DATE NOT NULL,
  `komoditas` VARCHAR(50) NOT NULL,
  `volume` VARCHAR(50) NOT NULL,
  `tercapai` VARCHAR(50) NOT NULL,
  `progress` INT NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `target` (`tanggal`, `komoditas`, `volume`, `tercapai`, `progress`) VALUES
('2026-06-24', 'Kelapa Sawit', '10.0 Ton', '8.5 Ton', 85),
('2026-06-24', 'Karet', '2.0 Ton', '2.2 Ton', 100);
