const searchDb = require("../db/queries/searchQeries");
const categoriesDb = require("../db/queries/categoriesQueries");

async function searchProducts(req, res, next) {
  const { query, category_id } = req.query;
  try {
    if (category_id !== "-1") {
      const category = await categoriesDb.getCategory(category_id);
      const products = await searchDb.searchProducts({ query, category_id });
      res.render("categories/productsByCategory", { products, category });
    } else {
      const products = await searchDb.searchProducts({
        query,
        category_id: "",
      });
      res.render("products/index", { products, length: products.length });
    }
  } catch (err) {
    next(err);
  }
}

module.exports = {
  searchProducts,
};
