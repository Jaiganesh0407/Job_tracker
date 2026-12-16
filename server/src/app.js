const express = require('express');
const cors = require('cors');
const routes = require('./routes/applicationRoutes');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();
app.use(cors());
app.use(express.json());
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/applications', routes);
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;

