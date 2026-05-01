# 🏥 Retrieval-Augmented Vision-Language System for Medical Diagnosis

![Next.js](https://img.shields.io/badge/Next.js-React-black) ![FastAPI](https://img.shields.io/badge/FastAPI-Python-009688) ![HuggingFace](https://img.shields.io/badge/HuggingFace-Transformers-orange) ![License](https://img.shields.io/badge/License-MIT-blue)

A state-of-the-art, full-stack Medical AI system that utilizes a **Classification-Routed Retrieval-Augmented Generation (RAG) Pipeline**. Instead of relying on generic "black-box" AI predictions, this system accurately classifies medical imagery (Chest X-Rays) using a Fine-Tuned Medical Vision Transformer (ViT) and cross-references its findings with a database of verified historical medical reports to generate evidence-based clinical diagnoses.

## ✨ Key Features
- **Deterministic Medical Vision Analysis**: Uses `lxyuan/vit-xray-pneumonia-classification`, a Vision Transformer explicitly fine-tuned on real hospital datasets to detect Pneumonia vs Normal lungs.
- **Evidence-Based RAG Pipeline**: Retrieves highly similar historical X-Rays and real doctors' reports to back up its clinical claims, preventing dangerous "AI hallucinations".
- **Clinical Auditability**: Doctors can click on the retrieved historical references in the UI to manually verify the AI's logic.
- **Cloud-Ready & Scalable**: Features an asynchronous FastAPI backend, singleton model-loading, and a decoupled Next.js frontend to easily handle 50+ concurrent users without memory crashes.
- **Modern Dashboard**: A sleek, responsive, Tailwind-styled UI for seamless image uploading and patient history tracking.

## 🏗️ Architecture Flow

1. **Stage 1: Vision Classification**: An uploaded scan is processed by the Medical ViT to produce a highly accurate clinical label (`PNEUMONIA` or `NORMAL`) and a confidence score.
2. **Stage 2: RAG Routing**: Using the detected pathology, the system queries the Vector Database for matching historical medical records.
3. **Stage 3: Clinical Synthesis**: A comprehensive clinical explanation is generated, detailing physiological abnormalities (e.g., "alveolar opacities") and recommended treatments based on the retrieved evidence.

*For an in-depth, professional breakdown of the architecture, the datasets used (MIMIC-CXR), and advanced cloud scalability features, please read the included [RAG_EXPLANATION.md](./RAG_EXPLANATION.md).*

## 🚀 Setup & Installation

You will need two terminal windows to run this full-stack application locally.

### 1. Backend (AI & API Server)
```powershell
cd backend
python -m venv venv
# Activate the virtual environment (Windows)
.\venv\Scripts\activate
# Install dependencies
pip install -r requirements.txt
# Start the server
uvicorn main:app --reload
```
*The backend API runs on `http://localhost:8000`. You can view the auto-generated Swagger documentation at `http://localhost:8000/docs`.*

### 2. Frontend (Next.js User Interface)
Open a new terminal window:
```powershell
cd frontend
# Install Node dependencies
npm install
# Start the development server
npm run dev
```
*The interactive dashboard runs on `http://localhost:3000`.*

## 📁 Project Structure
- `/backend`: FastAPI Python server containing the AI logic (`rag.py`), SQLite database config, and Hugging Face transformer pipelines.
- `/frontend`: Next.js React application with Tailwind CSS for the user dashboard.
- `RAG_EXPLANATION.md`: Extensive technical documentation regarding the multimodal RAG architecture.
- `SETUP.md`: Alternative setup notes and instructions.

## 🔮 Future Roadmap
- Integration with specialized medical encoders like **RadCLIP**.
- Native **DICOM (.dcm)** file parsing to preserve pixel-perfect medical metadata.
- **Iterative Multi-Hop RAG** for filtering cases by patient demographics.
- **Federated Learning** database sharing for cross-hospital HIPAA compliance.
