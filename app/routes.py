from fastapi import APIRouter, UploadFile, File, HTTPException
import shutil
from pathlib import Path
from app.rag import answer_question, build_knowledge_base

router = APIRouter()

UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)


@router.get("/")
def home():
    return {"status": "Server is running"}


@router.get("/ask")
def ask(question: str = "What is RAG?"):
    """Endpoint to answer questions from the knowledge base."""
    ans = answer_question(question)
    return {"question": question, "answer": ans}


@router.post("/upload")
def upload_pdf(file: UploadFile = File(...)):
    """Receives, saves, and indexes an uploaded PDF document."""
    if not file.filename or not file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Please upload a PDF file.")

    filename = Path(file.filename).name
    file_path = UPLOAD_DIR / filename

    try:
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        total_chunks = build_knowledge_base(str(file_path))
        if total_chunks == 0:
            raise HTTPException(
                status_code=400,
                detail="The PDF contains no readable text.",
            )
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(
            status_code=422,
            detail=f"Could not process PDF: {exc}",
        ) from exc

    return {
        "message": f"{filename} uploaded and processed ({total_chunks} chunks).",
        "filename": filename,
    }
