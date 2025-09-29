# 📝 Markdown Note-taking App

A simple **RESTful API** built with **Node.js + Express** that allows users to:
- Upload and save notes in **Markdown** format
- **Check grammar** of notes before saving
- **List all saved notes**
- **Render Markdown as HTML** in both API and browser UI

This project demonstrates:
- Handling file uploads in a REST API
- Parsing and rendering Markdown using libraries
- Grammar checking with an external tool or library
- Serving a basic HTML UI alongside an API

---

## 🚀 Features

- **Upload / Save Note**  
  Upload a Markdown file or send raw Markdown text to save it.  

- **Grammar Check**  
  Check grammar/spelling mistakes in a note.  

- **List Notes**  
  Retrieve all saved notes.  

- **Render Note**  
  Convert Markdown into **HTML** and return it through an endpoint or via the browser UI (`index.html`).  

---

## 📂 Project Structure

```

.
├── uploads/                        # Stores uploaded markdown files
├── routes/                         # Route definitions
│   ├── uploads.route.js            # /upload routes
│   ├── render.route.js             # /render routes
│   ├── get.route.js                # / (list notes)
│   └── grammar.route.js            # /grammar routes
│
├── controllers/                    # Route handlers (business logic)
│   ├── uploads.controller.js       # Handles uploading & saving markdown notes
│   ├── grammar.controller.js       # Handles grammar checking
│   ├── render.controller.js        # Renders markdown as HTML
│   └── get.controller.js           # Lists saved notes
│
├── middlewares/
│   └── upload-disk.js              # File upload middleware (multer setup, etc.)
│
├── server.js                       # Express server entry point
├── package.json
└── index.html                      # Simple UI for interacting with the app

````

---

## ⚙️ Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/markdown-note-app.git
   cd markdown-note-app

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the server:

   ```bash
   npm start
   ```

   By default, the server runs on [http://localhost:5000](http://localhost:5000).


## 🛠️ API Endpoints

### 1. Upload & Save a Note

**POST** `/upload`
Upload a Markdown file (`multipart/form-data`) or raw Markdown text.

---

### 2. Grammar Check

**POST** `/grammar/:fileId`
Choose which file which was uploaded previously you want to check its grammar

Response will include grammar suggestions and the original text.

---

### 3. List Notes

**GET** `/`
Returns a list of saved Markdown notes.

---

### 4. Render a Note

**GET** `/render/:fileId`
Returns the HTML version of a given Markdown note.

---

## 🌐 UI (`index.html`)

A minimal web interface (`index.html`) is included for quick testing.
It allows you to:

* Upload Markdown notes
* List saved notes
* View rendered HTML

Open `index.html` in a browser while the server is running.

---

## 📦 Environment Variables

* `PORT` (optional): Port to run the server (default: `5000`).

Solution for Markdown Note-taking App Project https://roadmap.sh/projects/markdown-note-taking-app