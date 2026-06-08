const router = require("express").Router();
const upload = require("../utils/imageUploader");
const validateProductForm = require("../middlewares/validateProductForm");
const controller = require("../controllers/productsController");

// GET /products - all products page
router.get("/", controller.showAllProducts);

// GET /products/:id - single product page
router.get("/single/:id", controller.showSingleProduct);

// GET /products/new - create new product page
router.get("/new", controller.showCreateForm);

// POST /products/new - handle new product creation
router.post(
  "/new",
  upload.single("image_file"),
  validateProductForm,
  controller.createProduct,
);

// POST /products/delete - delete product
router.post("/delete", controller.deleteProduct);

// POST /products/update - update product
router.post("/update", controller.updateProductCategory);

module.exports = router;
