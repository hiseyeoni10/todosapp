const express = require("express");
const pool = require("../db");
const router = express.Router();

// 메인: 지역 카드 + 지역별 장소 수
router.get("/", async (req, res, next) => {
  try {
    const [areas] = await pool.query(
      `SELECT a.*, COUNT(p.id) AS place_count
       FROM areas a LEFT JOIN places p ON p.area_id = a.id
       GROUP BY a.id ORDER BY a.id`
    );
    res.render("index", { areas });
  } catch (err) { next(err); }
});

// 지역별 장소 목록 (카테고리 필터, 검색, 정렬)
router.get("/areas/:id", async (req, res, next) => {
  try {
    const { category = "all", q = "", sort = "new" } = req.query;
    const [[area]] = await pool.query("SELECT * FROM areas WHERE id = ?", [req.params.id]);
    if (!area) return res.redirect("/");

    let sql = "SELECT * FROM places WHERE area_id = ?";
    const params = [req.params.id];
    if (category !== "all") { sql += " AND category = ?"; params.push(category); }
    if (q.trim() !== "") { sql += " AND (name LIKE ? OR description LIKE ?)"; params.push(`%${q}%`, `%${q}%`); }
    sql += sort === "rating" ? " ORDER BY rating DESC, id DESC" : " ORDER BY id DESC";

    const [places] = await pool.query(sql, params);
    res.render("area", { area, places, category, q, sort });
  } catch (err) { next(err); }
});

module.exports = router;
