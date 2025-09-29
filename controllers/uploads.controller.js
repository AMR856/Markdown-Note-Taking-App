const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
const filesDir = 'uploads/';
const path = require('path');
const fileLocation = require('../utils/file-location');
let files = [];


const uploadMemoryHandler = async(req, res) => {
  const isFound = files.find((file) => file.originalname === req.file.originalname);
  if (isFound){
    return res.status(400).json({
      'message': 'File already exists in the server'
    });
  }
  const file = req.file;
  const fileType = file.originalname.split('.')[1];
  if (fileType.toLowerCase() !== 'md'){
    res.status(400).json({
      'message': "File's type's not supported"
    });
  }
  file.id = uuidv4();
  file.createdAt = Date()
  file.location = fileLocation.memory;
  files.push(file);
  res.status(200).json({
    message: "File uploaded successfully",
    filename: file.originalname.split('.').slice(0, 2).join('.'),
    size: file.size,
    id: file.id,
    createdAt: file.createdAt,
    location: file.location
  });
};

const uploadDiskHandler = async(req, res) => {
  const file = req.file;
  const fileType = file.originalname.split('.')[1];
  if (fileType.toLowerCase() !== 'md'){
    res.status(400).json({
      'message': "File's type's not supported"
    });
  }
  file.id = uuidv4();
  file.location = fileLocation.memoryDisk;
  files.push(file);
  const isFound = files.find((file) => file.originalname === req.file.originalname);
  if (isFound){
    return res.status(200).json({
      'message': 'File was uploaded to the disk'
    });
  }
  res.status(200).json({
    message: "File uploaded successfully",
    filename: file.originalname.split('.').slice(0, 2).join('.'),
    size: file.size,
    id: file.id,
    createdAt: file.createdAt,
    location: file.location
  });
};

const saveFileDisk = async(req, res) => {
  const { id } = req.params;
  const file = files.find((file) => file.id === id);
  if (!file){
    return res.status(404).json({
      message: 'File not found'
    });
  }
  try{
    fs.writeFileSync(path.join(filesDir, `${file.id}.txt`), file.buffer.toString('utf-8'));
    return res.status(200).json({
      message: 'File was saved successfully'
    });
  } catch(err){
    res.status(500).json({
      message: 'Internal Server error',
      error: err
    });
  }
};


module.exports = {
  uploadDiskHandler,
  uploadMemoryHandler,
  files,
  saveFileDisk
};
