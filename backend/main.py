from fastapi import FastAPI
from routes.upload import router as upload_router
app=FastAPI()
@app.get("/")
def home():
    return {"message":"backend running"}
app.include_router(upload_router)
