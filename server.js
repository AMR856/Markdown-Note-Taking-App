const express = require("express");
const app = express();
const fs = require('fs');
const port = process.env.PORT || 5000;
const filesDir = 'uploads/';
const uploadRouter = require('./routes/uploads.route');
const renderRouter = require('./routes/render.route');
const getRouter = require('./routes/get.route');
const grammarRouter = require('./routes/grammar.route');
const swaggerSpec = require("./config/swagger");
const swaggerUi = require("swagger-ui-express");


app.use('/upload', uploadRouter);
app.use('/render', renderRouter);
app.use('/', getRouter);
app.use('/grammar', grammarRouter);
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

if (!fs.existsSync(filesDir)) {
  fs.mkdirSync(filesDir);
}

app.listen(port, () => console.log(`Server started on http://localhost:${port}`));