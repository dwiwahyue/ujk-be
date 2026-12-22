USE db_sekolah;

SELECT * FROM siswa;
CALL sp_daftar_siswa();
SELECT nama_jurusan, fn_jumlah_siswa(id_jurusan) AS jumlah FROM jurusan;
SELECT * FROM log_siswa;

START TRANSACTION;
INSERT INTO siswa VALUES ('X001', 'Uji Rollback', 'BSD', '2008-01-01', 1);
ROLLBACK;
SELECT * FROM siswa WHERE kode_siswa = 'X001';

START TRANSACTION;
INSERT INTO siswa VALUES ('X002', 'Uji Commit', 'BSD', '2008-01-01', 1);
COMMIT;
SELECT * FROM siswa WHERE kode_siswa = 'X002';
DELETE FROM siswa WHERE kode_siswa = 'X002';
