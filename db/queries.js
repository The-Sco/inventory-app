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

async function searchProducts({ query, category_id }) {
  console.log(category_id);
  if (category_id.length > 0) {
    const res = await pool.query(
      "SELECT * FROM products WHERE (title ILIKE $1 OR description ILIKE $1 OR image_url ILIKE $1) AND category_id = $2",
      [`%${query}%`, category_id],
    );
    return res.rows;
  }
  const res = await pool.query(
    "SELECT * FROM products WHERE title ILIKE $1 OR description ILIKE $1 OR image_url ILIKE $1",
    [`%${query}%`],
  );

  return res.rows;
}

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

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct,
  searchProducts,
  getCategories,
  getCategory,
  getProductsByCategory,
  createCategory,
  deleteCategory,
  getProductCategory,
};
