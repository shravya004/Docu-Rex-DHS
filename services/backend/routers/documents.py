# routers/documents.py
from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models import Document
from routers.users import get_current_user, admin_only

router = APIRouter(prefix="/documents", tags=["Documents"])


@router.post("/", status_code=201)
async def upload_document(file: UploadFile = File(...), current_user = Depends(get_current_user), db: Session = Depends(get_db)):
    # read file bytes if you want to hash or save
    contents = await file.read()
    # optional: save to disk or cloud, or compute hash here
    doc = Document(filename=file.filename, owner_id=current_user.id, status="pending")
    db.add(doc)
    db.commit()
    db.refresh(doc)
    return {"id": doc.id, "filename": doc.filename, "status": doc.status}


@router.get("/pending")
def list_pending(current_user = Depends(admin_only), db: Session = Depends(get_db)):
    docs = db.query(Document).filter(Document.status == "pending").all()
    return [{"id": d.id, "filename": d.filename, "owner_id": d.owner_id} for d in docs]


@router.patch("/{doc_id}/approve")
def approve_document(doc_id: int, current_user = Depends(admin_only), db: Session = Depends(get_db)):
    doc = db.query(Document).filter(Document.id == doc_id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")
    doc.status = "approved"
    db.commit()
    return {"message": "Document approved", "id": doc.id}
