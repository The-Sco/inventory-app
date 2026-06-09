const dontenv = require("dotenv");
const { validationResult } = require("express-validator");
const getPublicIdFromUrl = require("../utils/getPublicIdFromUrl");
const categoriesDb = require("../db/queries/categoriesQueries");
const productsDb = require("../db/queries/productsQueries");
const cloudinary = require("../utils/cloudinary");
const AppError = require("../utils/AppError");

async function showAllProducts(req, res, next) {
  try {
    await productsDb.getAllProducts().then((products) => {
      res.render("products/index", { products, length: products.length });
    });
  } catch (err) {
    next(err);
  }
}

async function showSingleProduct(req, res, next) {
  const productId = req.params.id;
  try {
    const product = await productsDb.getProductById(productId);
    if (product) {
      const category = await productsDb.getProductCategory(productId);
      const categories = await categoriesDb.getCategories();
      res.render("products/product", {
        product,
        category,
        categories,
      });
    } else {
      next(new AppError("This plushie does not exist in our store", 404));
    }
  } catch (err) {
    next(err);
  }
}

async function showCreateForm(req, res, next) {
  try {
    res.render("products/createProductForm", {
      categories: await categoriesDb.getCategories(),
    });
  } catch (err) {
    next(err);
  }
}

async function createProduct(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const categories = await categoriesDb.getCategories();
      res.render("products/createProductForm", {
        categories,
        errors: errors.mapped(),
        product: req.body,
      });
      return;
    }
    const { title, description, price, category_id } = req.body;
    let image_url = null;
    const formated_category_id = Number(category_id) || null;

    // 1. check if there's an uploaded file and try to upload it to Cloudinary
    if (req.file) {
      try {
        const fileBase64 = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;

        // send the file to Cloudinary
        const uploadResult = await cloudinary.uploader.upload(fileBase64, {
          folder: "plushie_store",
        });

        // Cloudinary returns a URL for the uploaded image, we can use it directly or modify it to add transformations
        image_url = uploadResult.secure_url.replace(
          "/upload/",
          `/upload/${process.env.IMAGE_FORMAT}/`,
        );
      } catch (cloudinaryErr) {
        // if upload fails, log the error and continue without setting image_url, so the default placeholder will be used
        console.error(
          "Cloudinary upload failed, using default placeholder:",
          cloudinaryErr,
        );
        // we don't return an error here because we want to allow product creation even if the image upload fails
      }
    }

    // 2. if no image was uploaded or if the upload failed, use a default placeholder image URL
    if (!image_url) {
      image_url = `https://res.cloudinary.com/dbbpyppam/image/upload/${process.env.IMAGE_FORMAT}/dpr_auto/placeholder_t7mblf`;
    }

    // 3. create the product in the database with the provided data and the determined image_url
    await productsDb.createProduct({
      title,
      description: description || "No description provided",
      price,
      image_url,
      formated_category_id,
    });

    res.redirect("/products");
  } catch (err) {
    // if any error occurs during the process, log it and send a 500 response
    next(err);
  }
}

async function deleteProduct(req, res, next) {
  try {
    const { id } = req.body;
    const product = await productsDb.getProductById(id);
    if (product && product.image_url) {
      const publicId = getPublicIdFromUrl(product.image_url);
      if (publicId && publicId !== "placeholder_t7mblf") {
        await cloudinary.uploader.destroy(publicId);
        console.log(`[Cloudinary]: Image ${publicId} successfully deleted.`);
      }
    }
    await productsDb.deleteProduct(id);
    res.redirect("/products");
  } catch (err) {
    next(err);
  }
}

async function updateProductCategory(req, res, next) {
  try {
    const { category_id, productId } = req.body;
    const formatedId = Number(category_id) || null;
    await productsDb.updateProductCategory(productId, formatedId);
    res.redirect("/products");
    return;
  } catch (err) {
    next(err);
  }
}

module.exports = {
  showAllProducts,
  showSingleProduct,
  showCreateForm,
  createProduct,
  deleteProduct,
  updateProductCategory,
};
