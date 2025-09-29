const express  = require('express')
const router = express.Router();

const {
  fixGrammar
} = require('../controllers/grammar.controller');

router
.get('/:id', fixGrammar);

module.exports = router;