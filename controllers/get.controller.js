const { files } = require('./uploads.controller');


const getAllNotes = async(req, res) => {
  const filesWithoutBuffer = files.map((file) => ({
    filename: file.originalname.split('.').slice(0, 2).join('.'),
    size: file.size,
    id: file.id,
    createdAt: file.createdAt,
    location: file.location
  }));
  res.status(200).json({
    data: filesWithoutBuffer
  });
};

module.exports = {
  getAllNotes
};
