const router = require("express").Router();
const db = require("../db/queries");

async function showAllCategories(req, res) {
  try {
    const categories = await db.getCategories();
    res.render("categories/allCategories", { categories });
  } catch (err) {
    console.error("Error fetching categories:", err);
    res.status(500).send("Internal Server Error");
  }
}

async function showProductsByCategory(req, res) {
  const categoryId = req.params.id;
  try {
    const category = await db.getCategory(categoryId);
    const products = await db.getProductsByCategory(categoryId);
    res.render("categories/productsByCategory", { category, products });
  } catch (err) {
    console.error("Error fetching products by category:", err);
    res.status(500).send("Internal Server Error");
  }
}

function showCreateForm(req, res) {
  try {
    res.render("categories/createCategoryForm");
  } catch (err) {
    console.error("Error showing create category form:", err);
    res.status(500).send("Internal Server Error");
  }
}

async function createCategory(req, res) {
  const { name, description } = req.body;
  try {
    await db.createCategory(name, description || "No descrtiption provided");
    res.redirect("/categories");
  } catch (err) {
    console.error("Critical error creating category in DB:", err);
    res.status(500).send("Internal Server Error");
  }
}

async function deleteCategory(req, res) {
  const { categoryId } = req.body;
  try {
    await db.deleteCategory(categoryId);
    res.redirect("/categories");
  } catch (err) {
    console.error("Error deliting category:", err);
    res.status(500).send("Internal Server Error");
  }
}

module.exports = {
  showAllCategories,
  showProductsByCategory,
  showCreateForm,
  createCategory,
  deleteCategory,
};
