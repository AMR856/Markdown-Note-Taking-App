const express  = require('express')
const router = express.Router();
const multer = require('multer');
const storage = multer.memoryStorage();
const uploadMemory = multer({ storage });

const {
  uploadDiskHandler,
  uploadMemoryHandler,
  saveFileDisk
} = require('../controllers/uploads.controller');
const uploadDisk = require('../middlewares/upload-disk');
const htmlTag = 'my-file';

/**
 * @swagger
 * /upload:
 *   post:
 *     summary: Upload a Markdown file (in-memory)
 *     description: >
 *       Upload a `.md` file to memory.  
 *       Returns metadata and a generated ID for the file.
 *     tags: [Uploads]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               my-file:
 *                 type: string
 *                 format: binary
 *                 description: The Markdown file to upload
 *     responses:
 *       200:
 *         description: File uploaded successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: File uploaded successfully
 *                 filename:
 *                   type: string
 *                   example: example.md
 *                 size:
 *                   type: integer
 *                   example: 345
 *                 id:
 *                   type: string
 *                   example: "550e8400-e29b-41d4-a716-446655440000"
 *                 createdAt:
 *                   type: string
 *                   example: "Mon Sep 29 2025 12:34:56 GMT+0000"
 *                 location:
 *                   type: string
 *                   example: memory
 *       400:
 *         description: Invalid file type or duplicate file
 *       500:
 *         description: Internal server error
 */

router
.post("/", uploadMemory.single(htmlTag), uploadMemoryHandler);

/**
 * @swagger
 * /upload/disk:
 *   post:
 *     summary: Upload a Markdown file (directly to disk)
 *     description: >
 *       Upload a `.md` file directly to disk (bypasses memory).  
 *       Returns metadata or confirmation.
 *     tags: [Uploads]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               my-file:
 *                 type: string
 *                 format: binary
 *                 description: The Markdown file to upload
 *     responses:
 *       200:
 *         description: File uploaded successfully or already exists
 *       400:
 *         description: Invalid file type
 *       500:
 *         description: Internal server error
 */


router
.post('/disk', uploadDisk.single(htmlTag), uploadDiskHandler);

/**
 * @swagger
 * /upload/save/{id}:
 *   get:
 *     summary: Save a memory-uploaded file to disk
 *     description: >
 *       Persists a file (uploaded to memory) into the `uploads/` directory on disk.  
 *       The file is saved as `{id}.txt`.
 *     tags: [Uploads]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The unique file ID generated during upload
 *     responses:
 *       200:
 *         description: File saved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: File was saved successfully
 *       404:
 *         description: File not found
 *       500:
 *         description: Internal server error
 */

router
.get('/save/:id', saveFileDisk);

module.exports = router;