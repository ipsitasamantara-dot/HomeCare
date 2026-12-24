// All errors from the routes come here
function errorHandler(err, req, res, next) {
  console.error(err.message);
  // Wrong input from the user gives 400, anything else gives 500
  const badInput = err.name === "ValidationError" || err.name === "CastError" || err.status === 400;
  res.status(badInput ? 400 : 500).json({
    message: badInput ? err.message : "Something went wrong on the server",
  });
}

module.exports = errorHandler;
