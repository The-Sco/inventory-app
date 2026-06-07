const router = require("express").Router();

// GET /products - all products page
router.get("/", controller.showAllProducts);

// GET /product/:id - single product page
router.get("/:id", controller.showSingleProduct);

// GET /product/new - create new product page
route.get("/new", contoller.showCreateForm);

router.post("/new", controller.createProduct);

module.exports = router;
