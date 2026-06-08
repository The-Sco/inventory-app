const router = require("express").Router();
const validateCategoryForm = require("../middlewares/validateCategoryForm");
const controller = require("../controllers/categoriesController");

// GET /categories - all categories page
router.get("/", controller.showAllCategories);

// // GET /category/single/:id - products by category page
router.get("/single/:id", controller.showProductsByCategory);

// // GET /category/new - create new category page
router.get("/new", controller.showCreateForm);

// POST /categories/new - handle new category creation
router.post("/new", validateCategoryForm, controller.createCategory);

// DELETE /categories/delete - delete category
router.post("/delete", controller.deleteCategory);

module.exports = router;
