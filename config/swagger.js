const swaggerJsDoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Markdown Note-taking API",
      version: "1.0.0",
      description:
        "A simple RESTful API for uploading, saving, checking grammar, listing, and rendering Markdown notes.",
    },
    servers: [
      {
        url: "http://localhost:5000",
        description: "Local server",
      },
    ],
  },
  apis: ["./routes/*.js"],
};

const swaggerSpec = swaggerJsDoc(options);


module.exports = swaggerSpec;
