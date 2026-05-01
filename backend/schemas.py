from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class UserCreate(BaseModel):
    username: str
    password: str

class UserResponse(BaseModel):
    id: int
    username: str

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None

class RetrievedCaseResponse(BaseModel):
    id: int
    case_filename: str
    similarity_score: str
    report_text: str

    class Config:
        from_attributes = True

class UploadedImageResponse(BaseModel):
    id: int
    filename: str
    upload_date: datetime
    diagnosis: Optional[str] = None
    confidence: Optional[str] = None
    explanation: Optional[str] = None
    retrieved_cases: List[RetrievedCaseResponse] = []

    class Config:
        from_attributes = True
