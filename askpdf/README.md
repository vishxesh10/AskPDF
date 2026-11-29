# AskPDF Frontend

The AskPDF web interface is built with React and Vite. It lets you upload a PDF
and ask questions about its indexed text.

## Requirements

- Node.js and npm
- The AskPDF FastAPI backend running at `http://127.0.0.1:8000`

## Run locally

From this directory, install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To use a backend at another address, update
`API_BASE_URL` in `src/config.js`.

## PDF uploads

Choose a PDF from **Upload PDF**. The backend must be running, and the PDF must
contain extractable text; scanned/image-only PDFs are not supported. Each
successful upload replaces the currently indexed document. Upload errors are
shown in the app.

## Production build

```bash
npm run build
```
