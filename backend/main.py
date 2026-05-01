from fastapi import FastAPI, Depends, HTTPException, status, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import os
import shutil

import models, schemas, database, rag

models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="Vision-Language Medical RAG System")

# Setup CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "./uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

def get_default_user(db: Session):
    user = db.query(models.User).filter(models.User.username == "default").first()
    if not user:
        user = models.User(username="default", hashed_password="nopassword")
        db.add(user)
        db.commit()
        db.refresh(user)
    return user

@app.post("/upload-image", response_model=schemas.UploadedImageResponse)
def upload_image(
    file: UploadFile = File(...),
    db: Session = Depends(database.get_db)
):
    current_user = get_default_user(db)
    
    # Save the file
    file_location = f"{UPLOAD_DIR}/{file.filename}"
    with open(file_location, "wb+") as file_object:
        shutil.copyfileobj(file.file, file_object)
        
    # Create DB entry
    db_image = models.UploadedImage(filename=file.filename, owner_id=current_user.id)
    db.add(db_image)
    db.commit()
    db.refresh(db_image)
    
    # 1. RAG Retrieval
    retrieved_cases_data = rag.retrieve_similar_cases(file_location)
    
    # Save retrieved cases
    db_retrieved_cases = []
    for rc in retrieved_cases_data:
        db_case = models.RetrievedCase(
            image_id=db_image.id,
            case_filename=rc["case_filename"],
            similarity_score=rc["similarity_score"],
            report_text=rc["report_text"]
        )
        db.add(db_case)
        db_retrieved_cases.append(db_case)
        
    db.commit()
    
    # 2. AI Generation based on RAG
    diagnosis_data = rag.generate_diagnosis(retrieved_cases_data)
    
    db_image.diagnosis = diagnosis_data["diagnosis"]
    db_image.explanation = diagnosis_data["explanation"]
    db_image.confidence = diagnosis_data["confidence"]
    db.commit()
    db.refresh(db_image)
    
    return db_image

@app.get("/history", response_model=list[schemas.UploadedImageResponse])
def get_history(db: Session = Depends(database.get_db)):
    current_user = get_default_user(db)
    images = db.query(models.UploadedImage).filter(models.UploadedImage.owner_id == current_user.id).all()
    return images
