const pool = require("../pool");

async function searchProducts({ query, category_id }) {
  if (category_id.length > 0) {
    const res = await pool.query(
      "SELECT * FROM products WHERE (title ILIKE $1 OR description ILIKE $1 OR image_url ILIKE $1) AND category_id = $2",
      [`%${query}%`, category_id],
    );
    return res.rows;
  }
  const res = await pool.query(
    `SELECT * FROM products WHERE title ILIKE $1 OR description ILIKE $1 OR image_url ILIKE $1 OR 
    (SELECT name FROM categories c WHERE c.id = category_id) ILIKE $1`,
    [`%${query}%`],
  );

  return res.rows;
}

module.exports = {
  searchProducts,
};
