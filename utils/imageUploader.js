const multer = require("multer");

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

module.exports = upload;
