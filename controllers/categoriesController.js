const router = require("express").Router();
const db = require("../db/queries");
const AppError = require("../utils/AppError");

async function showAllCategories(req, res, next) {
  try {
    const categories = await db.getCategories();
    res.render("categories/allCategories", { categories });
  } catch (err) {
    next(err);
  }
}

async function showProductsByCategory(req, res, next) {
  const categoryId = req.params.id;
  try {
    const category = await db.getCategory(categoryId);
    if (category) {
      const products = await db.getProductsByCategory(categoryId);
      res.render("categories/productsByCategory", { category, products });
    } else {
      next(new AppError("This category does not exist in our store", 404));
    }
  } catch (err) {
    next(err);
  }
}

function showCreateForm(req, res, next) {
  try {
    res.render("categories/createCategoryForm");
  } catch (err) {
    next(err);
  }
}

async function createCategory(req, res, next) {
  const { name, description } = req.body;
  try {
    await db.createCategory(name, description || "No descrtiption provided");
    res.redirect("/categories");
  } catch (err) {
    next(err);
  }
}

async function deleteCategory(req, res, next) {
  const { categoryId } = req.body;
  try {
    await db.deleteCategory(categoryId);
    res.redirect("/categories");
  } catch (err) {
    next(err);
  }
}

module.exports = {
  showAllCategories,
  showProductsByCategory,
  showCreateForm,
  createCategory,
  deleteCategory,
};
