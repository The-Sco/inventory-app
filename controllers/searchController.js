const db = require("../db/queries");

async function searchProducts(req, res, next) {
  const { query, category_id } = req.query;
  try {
    if (category_id !== "-1") {
      const category = await db.getCategory(category_id);
      const products = await db.searchProducts({ query, category_id });
      res.render("categories/productsByCategory", { products, category });
    } else {
      const products = await db.searchProducts({ query, category_id: "" });
      res.render("products/index", { products, length: products.length });
    }
  } catch (err) {
    next(err);
  }
}

module.exports = {
  searchProducts,
};
