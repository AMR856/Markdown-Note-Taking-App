const { files } = require('./uploads.controller');


const getAllNotes = async(req, res) => {
  const filesWithoutBuffer = files.map(({ buffer, ...rest }) => rest);
  res.status(200).json({
    data: filesWithoutBuffer
  });
};

module.exports = {
  getAllNotes
};