const express  = require('express')
const router = express.Router();

const {
  getAllNotes
} = require('../controllers/get.controller');

/**
 * @swagger
 * /:
 *   get:
 *     summary: List all saved notes
 *     description: Retrieve a list of all saved Markdown notes stored in the server.
 *     tags: [Notes]
 *     responses:
 *       200:
 *         description: Successfully retrieved notes
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       filename:
 *                         type: string
 *                         example: "note1.md"
 *                       size:
 *                         type: integer
 *                         example: 2048
 *                       id:
 *                         type: string
 *                         example: "650f1a9b4f2c3a0012a3d456"
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                         example: "2025-09-29T12:34:56.000Z"
 *                       location:
 *                         type: string
 *                         example: "Memory only"
 *       500:
 *         description: Server error while retrieving notes
 */

router
.get('/', getAllNotes);

module.exports = router;