const fs = require("fs/promises");
const path = require("path");

const folder = path.join(__dirname, "../../logs");

async function logger(req, res, next) {
  try {
    await fs.mkdir(folder, { recursive: true });
    const line = `${new Date().toISOString()} ${req.method} ${req.originalUrl}\n`;
    await fs.appendFile(path.join(folder, "access.log"), line);
  } catch (error) {
    console.error("Gagal menulis log:", error.message);
  }
  next();
}

module.exports = logger;
