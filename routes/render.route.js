const express  = require('express')
const router = express.Router();
const {
  renderFileHandler
} = require('../controllers/render.controller');

router
.get('/:id', renderFileHandler);

module.exports = router;