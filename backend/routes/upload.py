from fastapi import APIRouter, UploadFile, File
from services.extractor import extract_text
import os

router=APIRouter()

UPLOAD_DIRS="uploads"
os.makedirs(UPLOAD_DIRS,exist_ok=True)

@router.post("/upload")
async def upload_file(file:UploadFile=File(...)):
    filepath=os.path.join(UPLOAD_DIRS,file.filename)

    with open(filepath,"wb") as f:
        f.write(await file.read())

    extension=os.path.splitext(file.filename)[1]
    text=extract_text(filepath,extension)
    return {
        "filename":file.filename,
        "text":text
    }
