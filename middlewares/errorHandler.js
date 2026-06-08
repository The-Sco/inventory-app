const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || "error";

  console.error("[ERROR LOG]:", err);

  if (err.statusCode === 404) {
    return res.status(404).render("errors/404", {
      title: "Page Not Found",
      message: err.message || "The item you are looking for does not exist.",
    });
  }

  res.status(err.statusCode).render("errors/500", {
    title: "Something Went Wrong",
    message:
      process.env.NODE_ENV === "development"
        ? err.message
        : "Internal Server Error. Please try again later.",
  });
};

module.exports = errorHandler;
