const pool = require("../pool");

async function getCategories() {
  const res = await pool.query("SELECT * FROM categories");
  return res.rows;
}

async function getCategory(categoryId) {
  const res = await pool.query("SELECT * FROM categories WHERE id = $1", [
    categoryId,
  ]);
  return res.rows[0];
}

async function getProductsByCategory(categoryId) {
  const res = await pool.query(
    "SELECT * FROM products WHERE category_id = $1",
    [categoryId],
  );
  return res.rows;
}

async function createCategory(name, description) {
  const res = await pool.query(
    "INSERT INTO categories (name, description) VALUES ($1, $2)",
    [name, description],
  );
  return;
}

async function deleteCategory(categoryId) {
  const res = await pool.query("DELETE FROM categories WHERE id = $1", [
    categoryId,
  ]);
  return;
}

async function getCategoryByName(name) {
  const res = await pool.query("SELECT * FROM categories WHERE name = $1", [
    name,
  ]);
  return res.rows[0];
}

module.exports = {
  getCategories,
  getCategory,
  getProductsByCategory,
  createCategory,
  deleteCategory,
  getCategoryByName,
};
