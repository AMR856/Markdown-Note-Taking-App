const MarkdownIt = require('markdown-it');
const sanitizeHtml = require('sanitize-html');
const fs = require('fs');
const md = new MarkdownIt({ html: true, linkify: true });
const { files } = require('./uploads.controller');

const renderFileHandler =  async (req, res) => {
    const { id } = req.params;
    let content; 
    try {
    content = await fs.promises.readFile(`../uploads/${id}.txt`, 'utf-8');
  } catch(e) {
    const file = files.find((file) => file.id === id);
    if (!file){
      return res.status(404).json({
        message: 'File not found'
      });
    }
    content = file.buffer.toString("utf-8");
  }
    const html = md.render(content);

    const clean = sanitizeHtml(html, {
      allowedTags: sanitizeHtml.defaults.allowedTags.concat([ 'img' ])
    });

    res.status(200).send(`<!doctype html><meta charset="utf-8"><body>${clean}</body>`);
};

module.exports = {
  renderFileHandler
}