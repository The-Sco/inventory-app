const { body } = require("express-validator");
const db = require("../db/queries/categoriesQueries");

const validateCategoryForm = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 3, max: 100 })
    .withMessage("Name must be between 3 and 255 characters")
    .custom(async (value) => {
      const existingCategory = await db.getCategoryByName(value);
      if (existingCategory) {
        throw new Error("A category with this name already exists");
      }
      return true;
    }),
  body("description")
    .trim()
    .isLength({ max: 500 })
    .withMessage("Description cannot exceed 500 characters"),
];

module.exports = validateCategoryForm;
