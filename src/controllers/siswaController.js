const db = require('../config/database');
const SiswaModel = require('../models/SiswaModel');

const siswa = new SiswaModel(db);
const FIELDS = ['nama_siswa', 'alamat_siswa', 'tgl_siswa', 'id_jurusan'];

const findEmpty = (body = {}, fields) =>
  fields.filter((field) => !String(body[field] ?? '').trim());

exports.getAll = async (req, res) => {
  res.json(await siswa.findAll());
};

exports.getOne = async (req, res) => {
  const data = await siswa.findById(req.params.kode);
  if (!data) return res.status(404).json({ message: 'Siswa tidak ditemukan' });
  res.json(data);
};

exports.create = async (req, res) => {
  const empty = findEmpty(req.body, ['kode_siswa', ...FIELDS]);
  if (empty.length) return res.status(400).json({ message: `Wajib diisi: ${empty.join(', ')}` });
  await siswa.create(req.body);
  res.status(201).json({ message: 'Data siswa ditambahkan' });
};

exports.update = async (req, res) => {
  const empty = findEmpty(req.body, FIELDS);
  if (empty.length) return res.status(400).json({ message: `Wajib diisi: ${empty.join(', ')}` });
  const count = await siswa.update(req.params.kode, req.body);
  if (!count) return res.status(404).json({ message: 'Siswa tidak ditemukan' });
  res.json({ message: 'Data siswa diperbarui' });
};

exports.remove = async (req, res) => {
  const count = await siswa.delete(req.params.kode);
  if (!count) return res.status(404).json({ message: 'Siswa tidak ditemukan' });
  res.json({ message: 'Data siswa dihapus' });
};

exports.getJurusan = async (req, res) => {
  const [rows] = await db.query('SELECT * FROM jurusan ORDER BY nama_jurusan');
  res.json(rows);
};
