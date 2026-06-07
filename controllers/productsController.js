const db = require("../db/queries");
const cloudinary = require("../cloudinary");

function showAllProducts(req, res) {
  db.getAllProducts()
    .then((products) => {
      res.render("index", { products, length: products.length });
    })
    .catch((err) => {
      console.error("Error fetching products:", err);
      res.status(500).send("Internal Server Error");
    });
}

function showSingleProduct(req, res) {
  const productId = req.params.id;
  db.getProductById(productId)
    .then((product) => {
      if (product) {
        res.render("product", { product });
      } else {
        res.status(404).send("Product not found");
      }
    })
    .catch((err) => {
      console.error("Error fetching product:", err);
      res.status(500).send("Internal Server Error");
    });
}

async function showCreateForm(req, res) {
  res.render("createProductForm", { categories: await db.getCategories() });
}

async function createProduct(req, res) {
  try {
    const { title, description, price, category_id } = req.body;
    let image_url = null;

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
          "/upload/w_400,h_400,c_fill,g_auto/f_auto/q_auto/",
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
      image_url =
        "https://res.cloudinary.com/dbbpyppam/image/upload/w_400,h_400,c_fill,g_auto/f_auto/q_auto/dpr_auto/placeholder_t7mblf";
    }

    // 3. create the product in the database with the provided data and the determined image_url
    await db.createProduct({
      title,
      description: description || "No description provided",
      price,
      image_url,
      category_id,
    });

    res.redirect("/products");
  } catch (err) {
    // if any error occurs during the process, log it and send a 500 response
    console.error("Critical error creating product in DB:", err);
    res.status(500).send("Internal Server Error");
  }
}

async function deleteProduct(req, res) {
  try {
    const { id } = req.body;
    await db.deleteProduct(id);
    res.redirect("/products");
  } catch (err) {
    console.error("Error during deleting:", err);
    res.status(500).send("Internal Server Error");
  }
}

module.exports = {
  showAllProducts,
  showSingleProduct,
  showCreateForm,
  createProduct,
  deleteProduct,
};
