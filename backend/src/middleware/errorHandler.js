// Centralized error handler. Converts known error types into clean JSON responses.
const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
    const messages = err.errors.map((e) => e.message);
    return res.status(400).json({ message: messages.join(', ') });
  }

  const status = err.statusCode || 500;
  const message = err.message || 'Something went wrong on the server.';
  res.status(status).json({ message });
};

const notFound = (req, res) => {
  res.status(404).json({ message: `Route ${req.originalUrl} not found.` });
};

module.exports = { errorHandler, notFound };
