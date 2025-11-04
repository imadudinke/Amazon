export const errorHandler = (err, req, res, next) => {
  console.error("🔥 Error:", err);

  if (err.code && err.code.startsWith("P")) {
    return res.status(400).json({
      status: "error",
      message: `Database error: ${err.meta?.cause || err.message}`,
      code: err.code,
    });
  }

  if (err.name === "ValidationError") {
    return res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }

  if (err.statusCode) {
    return res.status(err.statusCode).json({
      status: "error",
      message: err.message,
    });
  }

  return res.status(500).json({
    status: "error",
    message: "Internal Server Error",
  });
};
