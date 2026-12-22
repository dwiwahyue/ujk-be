const router = require("express").Router();
const c = require("../controllers/siswaController");

const wrap = (fn) => (req, res, next) => fn(req, res).catch(next);

router.get("/jurusan", wrap(c.getJurusan));
router.get("/siswa", wrap(c.getAll));
router.get("/siswa/:kode", wrap(c.getOne));
router.post("/siswa", wrap(c.create));
router.put("/siswa/:kode", wrap(c.update));
router.delete("/siswa/:kode", wrap(c.remove));

module.exports = router;
