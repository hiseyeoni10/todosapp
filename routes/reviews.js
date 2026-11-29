const express = require("express");
const pool = require("../db");
const router = express.Router();

// 후기 등록
router.post("/", async (req, res, next) => {
  try {
    const { place_id, nickname, content, rating } = req.body;
    if (!nickname || !nickname.trim() || !content || !content.trim()) {
      return res.redirect("/places/" + place_id);
    }
    await pool.query(
      "INSERT INTO reviews (place_id, nickname, content, rating) VALUES (?,?,?,?)",
      [place_id, nickname.trim(), content.trim(), rating || 5]
    );
    res.redirect("/places/" + place_id);
  } catch (err) { next(err); }
});

// 후기 삭제
router.post("/:id/delete", async (req, res, next) => {
  try {
    const [rows] = await pool.query("SELECT place_id FROM reviews WHERE id = ?", [req.params.id]);
    await pool.query("DELETE FROM reviews WHERE id = ?", [req.params.id]);
    res.redirect(rows.length ? "/places/" + rows[0].place_id : "/");
  } catch (err) { next(err); }
});

module.exports = router;
