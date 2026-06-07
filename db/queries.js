const pool = require("./pool");

async function getAllProducts() {
  const res = await pool.query("SELECT * FROM products");
  return res.rows;
}

async function getProductById(id) {
  const res = await pool.query("SELECT * FROM products WHERE id = $1", [id]);
  return res.rows[0];
}

async function createProduct(product) {
  const { title, description, price, image_url, category_id } = product;
  const res = await pool.query(
    "INSERT INTO products (title, description, price, image_url, category_id) VALUES ($1, $2, $3, $4, $5) RETURNING *",
    [title, description, price, image_url, category_id],
  );
  return;
}

async function searchProducts({ query, category }) {
  if (category !== "") {
    const res = await pool.query(
      "SELECT * FROM products WHERE (title ILIKE $1 OR description ILIKE $1 OR image_url ILIKE $1) AND category_id = $2",
      [`%${term}%`, category],
    );
    return res.rows;
  }
  const res = await pool.query(
    "SELECT * FROM products WHERE title ILIKE $1 OR description ILIKE $1 OR image_url ILIKE $1",
    [`%${query}%`],
  );

  return res.rows;
}

async function deleteProduct(productId) {
  const res = await pool.query("DELETE FROM products WHERE id = $1", [
    productId,
  ]);
  return;
}

async function getCategories() {
  const res = await pool.query("SELECT * FROM categories");
  return res.rows;
}

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  searchProducts,
  getCategories,
  deleteProduct,
};
