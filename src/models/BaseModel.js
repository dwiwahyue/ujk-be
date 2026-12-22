class BaseModel {
  constructor(db) {
    this.db = db;
  }

  findAll() {
    throw new Error("findAll belum diimplementasikan");
  }
  findById() {
    throw new Error("findById belum diimplementasikan");
  }
  create() {
    throw new Error("create belum diimplementasikan");
  }
  update() {
    throw new Error("update belum diimplementasikan");
  }
  delete() {
    throw new Error("delete belum diimplementasikan");
  }

  async transaction(work) {
    const conn = await this.db.getConnection();
    try {
      await conn.beginTransaction();
      const result = await work(conn);
      await conn.commit();
      return result;
    } catch (error) {
      await conn.rollback();
      throw error;
    } finally {
      conn.release();
    }
  }
}

module.exports = BaseModel;
