const pool = require("../pool");
const { getProductsByCategory } = require("./categoriesQueries");

async function getAllProducts() {
  const res = await pool.query("SELECT * FROM products");
  return res.rows;
}

async function getProductById(id) {
  const res = await pool.query("SELECT * FROM products WHERE id = $1", [id]);
  return res.rows[0];
}

async function createProduct(product) {
  const { title, description, price, image_url, formated_category_id } =
    product;
  const res = await pool.query(
    "INSERT INTO products (title, description, price, image_url, category_id) VALUES ($1, $2, $3, $4, $5)",
    [title, description, price, image_url, formated_category_id],
  );
  return;
}

async function deleteProduct(productId) {
  const res = await pool.query("DELETE FROM products WHERE id = $1", [
    productId,
  ]);
  return;
}

async function getProductCategory(productId) {
  const res = await pool.query(
    `
    SELECT c.id, c.name, c.description FROM products p 
    INNER JOIN categories c ON p.category_id = c.id
    WHERE p.id = $1`,
    [productId],
  );
  return res.rows[0];
}

async function updateProductCategory(productId, categoryId) {
  if (categoryId == "null") return;
  const res = await pool.query(
    "UPDATE products SET category_id = $2 WHERE id = $1",
    [productId, categoryId],
  );
}

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct,
  getProductsByCategory,
  getProductCategory,
  updateProductCategory,
};
