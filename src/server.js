require('dotenv').config();
const express = require('express');
const cors = require('cors');
const logger = require('./utils/logger');
const routes = require('./routes');

const app = express();
app.use(cors());
app.use(express.json());
app.use(logger);
app.use('/api', routes);

app.use((error, req, res, next) => {
  console.error(error);
  if (error.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({ message: 'Kode siswa sudah dipakai' });
  }
  res.status(500).json({ message: 'Terjadi kesalahan pada server' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server berjalan di http://localhost:${PORT}`));
