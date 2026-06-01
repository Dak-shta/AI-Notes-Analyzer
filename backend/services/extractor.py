import pdfplumber
from docx import Document
def extract_text(filepath,extension):
    text= " "
    if extension==".pdf":
        with pdfplumber.open(filepath) as pdf:
            for page in pdf.pages:
                text=text+page.extract_text() or " "
    elif extension==".txt":
        with open(filepath,"r",encoding="utf-8") as file:
            text=text+file.read()
    elif extension==".docx":
        doc=Document(filepath)
        for para in doc.paragraphs:
            text=text+para.text +"\n"
    return text