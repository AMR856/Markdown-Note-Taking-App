const express  = require('express')
const router = express.Router();
const {
  renderFileHandler
} = require('../controllers/render.controller');

/**
 * @swagger
 * /render/{id}:
 *   get:
 *     summary: Render a Markdown note as HTML
 *     description: >
 *       Convert a previously uploaded Markdown note into sanitized HTML.  
 *       If the file is not found on disk, the in-memory buffer is used.  
 *       The response is returned as a full HTML page.
 *     tags: [Notes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the note to render
 *     responses:
 *       200:
 *         description: HTML version of the note
 *         content:
 *           text/html:
 *             schema:
 *               type: string
 *               example: "<!doctype html><meta charset='utf-8'><body><h1>Hello</h1><p>This is a note.</p></body>"
 *       404:
 *         description: Note not found
 *       500:
 *         description: Server error while rendering note
 */


router
.get('/:id', renderFileHandler);

module.exports = router;