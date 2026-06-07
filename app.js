const express = require("express");
const path = require("path");
const productsRoute = require("./routes/productsRoute");
const categoriesRoute = require("./routes/categoriesRoute");
const searchRoute = require("./routes/searchRoute");

const app = express();
const port = 3000;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

app.set("view engine", "ejs");
app.use(express.static("public"));
app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
  res.redirect("/products");
});

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/products", productsRoute);
app.use("/categories", categoriesRoute);
app.use("/search", searchRoute);

// "/" - redirect to "/products"
// "/products" - all products page
// "/product/:id" - single product page
// "/product/new" - create new product page
// "/search?category=&query=term" - search results page

// "/categories" - all categories page
// "/category/:id" - products by category page
// "/category/new" - create new category page
// "/search?category=term&query=term" - search within category page
