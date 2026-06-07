const router = require("express").Router();
const controller = require("../controllers/productsController");
const multer = require("multer");

// GET /products - all products page
router.get("/", controller.showAllProducts);

// GET /products/:id - single product page
router.get("/single/:id", controller.showSingleProduct);

// GET /products/new - create new product page
router.get("/new", controller.showCreateForm);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // max file size 5MB
  },
  fileFilter: (req, file, cb) => {
    // Only allow JPEG, PNG, and WEBP image formats
    if (
      file.mimetype === "image/jpeg" ||
      file.mimetype === "image/png" ||
      file.mimetype === "image/webp"
    ) {
      cb(null, true); // accept the file
    } else {
      cb(
        new Error(
          "Unsupported file type! Only JPEG, PNG, and WEBP are allowed.",
        ),
        false,
      );
    }
  },
});

// POST /products/new - handle new product creation
router.post("/new", upload.single("image_file"), controller.createProduct);

// DELETE /products/delete - delete product
router.post("/delete", controller.deleteProduct);

module.exports = router;
