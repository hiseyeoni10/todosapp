const express = require("express");
const pool = require("../db");
const router = express.Router();

const CATEGORIES = ["맛집", "관광지", "카페", "쇼핑"];

// 등록 폼
router.get("/new", async (req, res, next) => {
  try {
    const [areas] = await pool.query("SELECT * FROM areas ORDER BY id");
    res.render("place_form", { place: {}, areas, categories: CATEGORIES, action: "/places", title: "장소 등록", areaId: req.query.area_id || "" });
  } catch (err) { next(err); }
});

// 등록
router.post("/", async (req, res, next) => {
  try {
    const { area_id, name, category, description, rating, price_range, map_url } = req.body;
    if (!name || !name.trim()) return res.redirect("/places/new");
    await pool.query(
      "INSERT INTO places (area_id, name, category, description, rating, price_range, map_url) VALUES (?,?,?,?,?,?,?)",
      [area_id, name.trim(), category, description || null, rating || 3, price_range || null, map_url || null]
    );
    res.redirect("/areas/" + area_id);
  } catch (err) { next(err); }
});

// 상세
router.get("/:id", async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      "SELECT p.*, a.name AS area_name FROM places p JOIN areas a ON p.area_id = a.id WHERE p.id = ?",
      [req.params.id]
    );
    if (rows.length === 0) return res.redirect("/");
    const [reviews] = await pool.query("SELECT * FROM reviews WHERE place_id = ? ORDER BY id DESC", [req.params.id]);
    res.render("place", { place: rows[0], reviews });
  } catch (err) { next(err); }
});

// 수정 폼
router.get("/:id/edit", async (req, res, next) => {
  try {
    const [rows] = await pool.query("SELECT * FROM places WHERE id = ?", [req.params.id]);
    if (rows.length === 0) return res.redirect("/");
    const [areas] = await pool.query("SELECT * FROM areas ORDER BY id");
    res.render("place_form", { place: rows[0], areas, categories: CATEGORIES, action: "/places/" + req.params.id + "/edit", title: "장소 수정", areaId: rows[0].area_id });
  } catch (err) { next(err); }
});

// 수정
router.post("/:id/edit", async (req, res, next) => {
  try {
    const { area_id, name, category, description, rating, price_range, map_url } = req.body;
    await pool.query(
      "UPDATE places SET area_id=?, name=?, category=?, description=?, rating=?, price_range=?, map_url=? WHERE id=?",
      [area_id, name.trim(), category, description || null, rating || 3, price_range || null, map_url || null, req.params.id]
    );
    res.redirect("/places/" + req.params.id);
  } catch (err) { next(err); }
});

// 가봤어요 토글
router.post("/:id/visited", async (req, res, next) => {
  try {
    await pool.query("UPDATE places SET visited = NOT visited WHERE id = ?", [req.params.id]);
    res.redirect("/places/" + req.params.id);
  } catch (err) { next(err); }
});

// 삭제
router.post("/:id/delete", async (req, res, next) => {
  try {
    const [rows] = await pool.query("SELECT area_id FROM places WHERE id = ?", [req.params.id]);
    await pool.query("DELETE FROM places WHERE id = ?", [req.params.id]);
    res.redirect(rows.length ? "/areas/" + rows[0].area_id : "/");
  } catch (err) { next(err); }
});

module.exports = router;
