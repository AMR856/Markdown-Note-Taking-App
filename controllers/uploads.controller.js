const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
const filesDir = 'uploads/';
const path = require('path');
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
  files.push(file);
  res.status(200).json({
    message: "File uploaded successfully (On memory)",
    filename: req.file.originalname,
    size: req.file.size,
    id: file.id
  });
};

const uploadDiskHandler = async(req, res) => {
  res.status(200).json({
    message: "File uploaded successfully (On disk)",
    filename: req.file.originalname,
    size: req.file.size,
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


<<<<<<< HEAD

=======
// const checkGrammar = async (req, res) => {
//   const text = req.body.text || "Yesterday I goes to the store but I forgetted my wallet at home. Their was many peoples in the line and it take long time. I buyed some apple’s and a milk, but the cashier don’t give me back the right change. Then I seen my friend which invite me to his house, but I doesn’t had time so I tell him “I will goes tomorrow”."; // fallback text

//   try {
//     const response = await axios.post(
//       "https://api.languagetool.org/v2/check",
//       new URLSearchParams({
//         text: text,
//         language: "en-US",
//       }),
//       {
//         headers: { "Content-Type": "application/x-www-form-urlencoded" },
//       }
//     );

//     const corrections = response.data.matches.map((match) => ({
//       message: match.message,
//       suggestions: match.replacements.map((r) => r.value),
//       context: match.context.text,
//     }));

//     res.status(200).json({
//       original: text,
//       corrections,
//     });
//   } catch (error) {
//     console.error("Error:", error.message);
//     res.status(500).json({ error: "Failed to check grammar" });
//   }
// };
>>>>>>> 79f6759483b316d45487367126225ca7c56a7499

module.exports = {
  uploadDiskHandler,
  uploadMemoryHandler,
  files,
  saveFileDisk
};
