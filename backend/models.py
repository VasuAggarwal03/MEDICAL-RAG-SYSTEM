from sqlalchemy import Column, Integer, String, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from database import Base
import datetime

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    hashed_password = Column(String)

    images = relationship("UploadedImage", back_populates="owner")

class UploadedImage(Base):
    __tablename__ = "uploaded_images"

    id = Column(Integer, primary_key=True, index=True)
    filename = Column(String)
    upload_date = Column(DateTime, default=datetime.datetime.utcnow)
    owner_id = Column(Integer, ForeignKey("users.id"))
    diagnosis = Column(String, nullable=True)
    confidence = Column(String, nullable=True)
    explanation = Column(String, nullable=True)

    owner = relationship("User", back_populates="images")
    retrieved_cases = relationship("RetrievedCase", back_populates="image")

class RetrievedCase(Base):
    __tablename__ = "retrieved_cases"

    id = Column(Integer, primary_key=True, index=True)
    image_id = Column(Integer, ForeignKey("uploaded_images.id"))
    case_filename = Column(String)
    similarity_score = Column(String)
    report_text = Column(String)

    image = relationship("UploadedImage", back_populates="retrieved_cases")
