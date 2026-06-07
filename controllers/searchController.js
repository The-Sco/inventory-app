const db = require("../db/queries");

function searchProducts(req, res) {
  const { query, category } = req.query;
  db.searchProducts({ query, category })
    .then((products) => {
      res.render("index", { products, length: products.length });
    })
    .catch((err) => {
      console.error("Error searching products:", err);
      res.status(500).send("Internal Server Error");
    });
}

module.exports = {
  searchProducts,
};
