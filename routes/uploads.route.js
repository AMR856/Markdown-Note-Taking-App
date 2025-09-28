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

router
.post("/", uploadMemory.single(htmlTag), uploadMemoryHandler);

router
.post('/disk', uploadDisk.single(htmlTag), uploadDiskHandler);

router
.get('/save/:id', saveFileDisk);

module.exports = router;