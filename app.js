const express = require("express");
const path = require("path");
const productsRoute = require("./routes/productsRoute");
const categoriesRoute = require("./routes/categoriesRoute");

const app = express();
const port = 3000;
console.log("Server is running on port " + port);

app.set("view engine", "ejs");
app.use(express.static("public"));
app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
  res.redirect("/products");
});

app.use(express.urlencoded({ extended: true }));
app.use("/products", productsRoute);
app.use("/categories", categoriesRoute);

// "/" - redirect to "/products"
// "/products" - all products page
// "/product/:id" - single product page
// "/?search=term" - search results page
// "/product/new" - create new product page

// "/categories" - all categories page
// "/category/:id" - products by category page
// "/category/:id?search=term" - search within category page
// "/category/new" - create new category page
