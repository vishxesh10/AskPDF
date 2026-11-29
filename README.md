# AskPDF - Cloud AI Backend API 📄⚡

A fast, lightweight, and cloud-ready **Retrieval-Augmented Generation (RAG)** backend built with **FastAPI**, **Google Gemini API**, and **ChromaDB**. It processes uploaded PDF documents and provides precise, context-aware answers powered by Google's latest multimodal models.

---

## 🌟 Key Features

- **Google Gemini Integration:** Uses `gemini-3.5-flash-lite` for text generation.
- **Instant Document Ingestion:** Upload `.pdf` files through a single `POST /upload` endpoint.
- **Lightweight Vector Indexing:** Fast deterministic vector hashing that requires **0 MB model downloads** and eliminates network timeouts.
- **RESTful API:** Clean FastAPI endpoints with interactive Swagger documentation (`/docs`).
- **Mobile & Web Ready:** Pre-configured CORS middleware to connect seamlessly with Android apps (Capacitor), desktop apps (Electron), and web frontends (React/Vite).

---

## 📁 Architecture & Structure

```
AskPDF-Backend/
│
├── app/
│   ├── config.py         # Environment variables & model configuration
│   ├── database.py       # ChromaDB vector store setup
│   ├── document.py       # PDF text extraction and chunking logic
│   ├── embeddings.py     # Lightweight vector embedding adapter
│   ├── rag.py            # Context retrieval & Gemini API inference
│   └── routes.py         # API route handlers (/upload, /ask)
│
├── main.py               # FastAPI entry point with CORS middleware
├── pyproject.toml        # Project dependencies
├── .env.example          # Environment variable template
└── README.md             # Project documentation
```

---

## ⚙️ Prerequisites & Setup

1. **Python:** >= 3.14
2. **Google Gemini API Key:** Get a free key from [Google AI Studio](https://aistudio.google.com/app/apikey).

### Installation Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/vishxesh10/AskPDF.git
   cd AskPDF
   ```

2. **Create and activate a virtual environment:**
   ```bash
   # Using uv
   uv venv
   # Or using standard python
   python -m venv .venv
   ```

3. **Install dependencies:**
   ```bash
   uv pip install -r pyproject.toml
   # Or with pip
   pip install -r pyproject.toml
   ```

4. **Configure Environment Variables:**
   Create a `.env` file in the root directory:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

---

## 🚀 Running the Server

Start the server using `uvicorn`:

```bash
uv run uvicorn main:app --reload
```

To allow connections from mobile devices or Android emulators on the same network:
```bash
uv run uvicorn main:app --host 0.0.0.0 --port 8000
```

The API will be available at `http://127.0.0.1:8000`.

### Running the Frontend

In a second terminal, start the Vite frontend:

```bash
cd askpdf
npm install
npm run dev
```

The frontend sends uploads to `http://127.0.0.1:8000` by default. If the backend
runs at a different address, update `API_BASE_URL` in `askpdf/src/config.js`.
Keep the backend running while using the frontend.

---

## 📡 API Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Health check endpoint. |
| `POST` | `/upload` | Upload a PDF using the `file` multipart form field. The PDF must contain extractable text. A successful upload replaces the currently indexed document. |
| `GET` | `/ask?question=...` | Query the knowledge base. Retrieves top chunks and returns Gemini's answer. |

Invalid file types return `400`; PDFs with no readable text also return `400`.
PDF parsing or indexing failures return `422`, with details in the response.
Scanned/image-only PDFs are not supported unless they contain an extractable text layer.

Interactive API Documentation:
👉 **`http://127.0.0.1:8000/docs`**

---

## ☁️ Deployment

This backend is designed to deploy on free cloud platforms such as **Render**, **Railway**, or **Fly.io**:

- **Build Command:** `pip install -r pyproject.toml`
- **Start Command:** `uvicorn main:app --host 0.0.0.0 --port $PORT`
- **Environment Variable:** Set `GEMINI_API_KEY` in your cloud dashboard.
