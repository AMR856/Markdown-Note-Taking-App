const express  = require('express')
const router = express.Router();

const {
  getAllNotes
} = require('../controllers/get.controller');

router
.get('/', getAllNotes);

module.exports = router;