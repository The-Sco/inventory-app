const express = require("express");
const path = require("path");
const app = express();
const port = 3000;
console.log("Server is running on port " + port);

app.set("view engine", "ejs");
app.use(express.static("public"));
app.set("views", path.join(__dirname, "views"));


INSERT INTO products (title, description, price,image_url, category_id) 
VALUES (
  'Плюшевая Акула', 
  'Знаменитая мягкая акула, идеальный друг для объятий и фотосессий.', 
  1499.00, 
  'https://example.com/images/shark.jpg', 
  1
);