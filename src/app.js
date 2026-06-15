// Express application factory. Kept separate from the HTTP server (index.js) so
// tests can exercise the app with supertest without binding a port.
const express = require('express');
const helmet = require('helmet');

const routes = require('./routes');
const requestContext = require('./middleware/requestContext');
const requestLogger = require('./middleware/requestLogger');
const notFoundHandler = require('./middleware/notFoundHandler');
const errorHandler = require('./middleware/errorHandler');

function createApp() {
  const app = express();

  app.use(helmet());
  app.use(express.json());
  app.use(requestContext);
  app.use(requestLogger);

  app.use('/', routes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

module.exports = createApp;
