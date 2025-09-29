const axios = require('axios');
const { files } = require('./uploads.controller');
const fixGrammar = async (req, res) => {
  const { id } = req.params;
  let content;

  try {
    content = await fs.promises.readFile(`../uploads/${id}.txt`, "utf-8");
  } catch (e) {
    const file = files.find((file) => file.id === id);
    if (!file) {
      return res.status(404).json({
        message: "File not found",
      });
    }
    content = file.buffer.toString("utf-8");
  }

  const text = content;
  const url = "https://api.languagetool.org/v2/check";

  try {
    const response = await axios.post(
      url,
      new URLSearchParams({
        text: text,
        language: "en-US",
      }),
      {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      }
    );

    let correctedText = text;
    const matches = response.data.matches.sort((a, b) => b.offset - a.offset);

    matches.forEach((match) => {
      if (match.replacements.length > 0) {
        const suggestion = match.replacements[0].value;
        correctedText =
          correctedText.slice(0, match.offset) +
          suggestion +
          correctedText.slice(match.offset + match.length);
      }
    });

    res.status(200).json({
      original: text,
      corrected: correctedText,
    });
  } catch (error) {
    console.error("Error:", error.message);
    res.status(500).json({ error: "Failed to check grammar" });
  }
};


module.exports = {
  fixGrammar
};