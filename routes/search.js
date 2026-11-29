const express = require("express");
const pool = require("../db");
const router = express.Router();

router.get("/search", async (req, res, next) => {
  try {
    const q = (req.query.q || "").trim();
    const likeQ = `%${q}%`;
    const [places] = await pool.query(
      "SELECT p.*, a.name AS area_name FROM places p JOIN areas a ON p.area_id = a.id WHERE p.name LIKE ? OR p.description LIKE ? OR a.name LIKE ? ORDER BY p.rating DESC",
      [likeQ, likeQ, likeQ]
    );
    res.render("search", { q, places });
  } catch (err) { next(err); }
});

module.exports = router;
