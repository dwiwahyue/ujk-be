const BaseModel = require('./BaseModel');

class SiswaModel extends BaseModel {
  async findAll() {
    const [rows] = await this.db.query('CALL sp_daftar_siswa()');
    return rows[0];
  }

  async findById(kode) {
    const [rows] = await this.db.execute(
      `SELECT kode_siswa, nama_siswa, alamat_siswa,
              DATE_FORMAT(tgl_siswa, '%Y-%m-%d') AS tgl_siswa, id_jurusan
       FROM siswa WHERE kode_siswa = ?`,
      [kode]
    );
    return rows[0];
  }

  create({ kode_siswa, nama_siswa, alamat_siswa, tgl_siswa, id_jurusan }) {
    return this.transaction((conn) =>
      conn.execute(
        `INSERT INTO siswa (kode_siswa, nama_siswa, alamat_siswa, tgl_siswa, id_jurusan)
         VALUES (?, ?, ?, ?, ?)`,
        [kode_siswa, nama_siswa, alamat_siswa, tgl_siswa, id_jurusan]
      )
    );
  }

  update(kode, { nama_siswa, alamat_siswa, tgl_siswa, id_jurusan }) {
    return this.transaction(async (conn) => {
      const [result] = await conn.execute(
        `UPDATE siswa SET nama_siswa = ?, alamat_siswa = ?, tgl_siswa = ?, id_jurusan = ?
         WHERE kode_siswa = ?`,
        [nama_siswa, alamat_siswa, tgl_siswa, id_jurusan, kode]
      );
      return result.affectedRows;
    });
  }

  delete(kode) {
    return this.transaction(async (conn) => {
      const [result] = await conn.execute('DELETE FROM siswa WHERE kode_siswa = ?', [kode]);
      return result.affectedRows;
    });
  }
}

module.exports = SiswaModel;
