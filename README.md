# Markdown Note-Taking App

A simple **Node.js + Express** application for uploading text/markdown files and rendering them as HTML.  
Uploaded files are stored in the `uploads/` directory and can be read/rendered using dedicated routes.

---

## 🚀 Features
- Upload `.txt` or `.md` files via HTTP routes.
- Files are stored on disk in the `uploads/` folder.
- Render uploaded markdown files into HTML.
- Auto-creates `uploads/` directory if it doesn’t exist.
- Modular routing (`/upload`, `/render`).

---

## 🛠 Tech Stack
- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [Multer](https://github.com/expressjs/multer) (for file uploads)
- [fs](https://nodejs.org/api/fs.html) (file system access)

---

## 📂 Project Structure
```

project-root/
│── server.js            # Main entry point
│── routes/
│    ├── uploads.route.js
│    └── render.route.js
│── controllers/
│    ├── uploads.controller.js
│    └── render.controller.js
│── uploads/             # Uploaded files (auto-created)
│── package.json
│── README.md

````

---

## ⚡ Installation
Clone the repository and install dependencies:

```bash
git clone https://github.com/your-username/markdown-note-taking-app.git
cd markdown-note-taking-app
npm install
````

---

## ▶️ Running the App

Start the server:

```bash
npm start
```

By default, the server runs at:

```
http://localhost:5000
```

---

## 📌 API Endpoints

### Upload a file

```
POST /upload
```

* Uploads a `.txt` or `.md` file and stores it in `uploads/`.

### Render a file

```
GET /render/:id
```

* Reads the uploaded file by ID/filename and renders it as HTML.


## 📝 Notes

* Uploaded files are saved with unique filenames to avoid collisions.
* Ensure `uploads/` folder has write permissions.
* You can change the port by setting the `PORT` environment variable:

  ```bash
  PORT=3000 npm start
  ```

