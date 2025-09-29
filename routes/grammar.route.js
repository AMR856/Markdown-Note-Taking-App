const express  = require('express')
const router = express.Router();

const {
  fixGrammar
} = require('../controllers/grammar.controller');

/**
 * @swagger
 * /grammar/{id}:
 *   get:
 *     summary: Check grammar of a saved note
 *     description: >
 *       Run a grammar check on a Markdown note that has already been uploaded, 
 *       using its `id`.  
 *       The response includes grammar suggestions and the original text.
 *     tags: [Notes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the uploaded note file
 *     responses:
 *       200:
 *         description: Grammar check results
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 original:
 *                   type: string
 *                   example: "# My Note\n\nThis are a wrong sentence."
 *                 corrected:
 *                   type: string
 *                   example: "# My Note\n\nThis is a wrong sentence."
 *       404:
 *         description: Note not found
 *       500:
 *         description: Server error while checking grammar
 */

router
.get('/:id', fixGrammar);

module.exports = router;