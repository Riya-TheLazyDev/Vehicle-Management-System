const morgan = require('morgan');

// Simple logger using morgan
const logger = morgan('dev');

module.exports = { logger };
