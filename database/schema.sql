CREATE DATABASE IF NOT EXISTS db_sekolah;
USE db_sekolah;

CREATE TABLE IF NOT EXISTS jurusan (
  id_jurusan INT AUTO_INCREMENT PRIMARY KEY,
  nama_jurusan VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS siswa (
  kode_siswa VARCHAR(10) PRIMARY KEY,
  nama_siswa VARCHAR(100) NOT NULL,
  alamat_siswa VARCHAR(255) NOT NULL,
  tgl_siswa DATE NOT NULL,
  id_jurusan INT NOT NULL,
  FOREIGN KEY (id_jurusan) REFERENCES jurusan(id_jurusan)
);

CREATE TABLE IF NOT EXISTS log_siswa (
  id_log INT AUTO_INCREMENT PRIMARY KEY,
  kode_siswa VARCHAR(10) NOT NULL,
  aksi VARCHAR(10) NOT NULL,
  waktu TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT IGNORE INTO jurusan (nama_jurusan) VALUES
  ('Rekayasa Perangkat Lunak'), ('Teknik Komputer dan Jaringan'), ('Multimedia');

DROP PROCEDURE IF EXISTS sp_daftar_siswa;
DELIMITER $$
CREATE PROCEDURE sp_daftar_siswa()
BEGIN
  SELECT s.kode_siswa, s.nama_siswa, s.alamat_siswa,
         DATE_FORMAT(s.tgl_siswa, '%Y-%m-%d') AS tgl_siswa,
         s.id_jurusan, j.nama_jurusan
  FROM siswa s JOIN jurusan j ON j.id_jurusan = s.id_jurusan
  ORDER BY s.kode_siswa;
END$$
DELIMITER ;

DROP FUNCTION IF EXISTS fn_jumlah_siswa;
DELIMITER $$
CREATE FUNCTION fn_jumlah_siswa(p_id INT) RETURNS INT
DETERMINISTIC READS SQL DATA
BEGIN
  DECLARE total INT;
  SELECT COUNT(*) INTO total FROM siswa WHERE id_jurusan = p_id;
  RETURN total;
END$$
DELIMITER ;

DROP TRIGGER IF EXISTS trg_siswa_insert;
CREATE TRIGGER trg_siswa_insert AFTER INSERT ON siswa FOR EACH ROW
  INSERT INTO log_siswa (kode_siswa, aksi) VALUES (NEW.kode_siswa, 'INSERT');
DROP TRIGGER IF EXISTS trg_siswa_update;
CREATE TRIGGER trg_siswa_update AFTER UPDATE ON siswa FOR EACH ROW
  INSERT INTO log_siswa (kode_siswa, aksi) VALUES (NEW.kode_siswa, 'UPDATE');
DROP TRIGGER IF EXISTS trg_siswa_delete;
CREATE TRIGGER trg_siswa_delete AFTER DELETE ON siswa FOR EACH ROW
  INSERT INTO log_siswa (kode_siswa, aksi) VALUES (OLD.kode_siswa, 'DELETE');
