const express = require("express");
const app = express();
const fs = require('fs');
const port = process.env.PORT || 5000;
const filesDir = 'uploads/';
const uploadRouter = require('./routes/uploads.route');
const renderRouter = require('./routes/render.route');

app.use('/upload', uploadRouter);
app.use('/render', renderRouter);

if (!fs.existsSync(filesDir)) {
  fs.mkdirSync(filesDir);
}

app.listen(port, () => console.log(`Server started on http://localhost:${port}`));