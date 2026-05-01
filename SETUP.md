# Retrieval-Augmented Vision-Language System for Medical Image Diagnosis

## Architecture Overview
- **Frontend**: Next.js (React 18), Tailwind CSS, Axios for communication.
- **Backend**: FastAPI (Python), SQLAlchemy ORM (SQLite used here, extensible to PostgreSQL/MongoDB).
- **RAG Pipeline**: 
  - **Vector DB**: ChromaDB for fast retrieval.
  - **Vision Model**: `openai/clip-vit-base-patch32` via HuggingFace `transformers` for image-to-vector embeddings.
  - **Language Model Simulation**: Simulates GPT-4V/LLaVA style generation taking retrieved context and the source image to output a diagnosis and explanation.

## Folder Structure
- `backend/`: Contains all FastAPI code (`main.py`, `models.py`, `schemas.py`, `database.py`, `auth.py`, `rag.py`) and `requirements.txt`.
- `frontend/`: Contains the Next.js app, with pages inside `src/app/` and components in `src/components/`.

## Setup Instructions

### 1. Backend Setup (Local Development)
1. Navigate to the `backend` directory: `cd backend`
2. Create a virtual environment: `python -m venv venv`
3. Activate the virtual environment:
   - Windows: `venv\Scripts\activate`
   - Linux/Mac: `source venv/bin/activate`
4. Install dependencies: `pip install -r requirements.txt`
5. Run the server: `uvicorn main:app --reload`
   - The backend will start at `http://localhost:8000`. 
   - View Auto-generated API documentation (Swagger UI) at: `http://localhost:8000/docs`.

### 2. Frontend Setup (Local Development)
1. Navigate to the `frontend` directory: `cd frontend`
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
   - The frontend will start at `http://localhost:3000`.

## Features Implemented
- **JWT Authentication**: Secure Login/Signup endpoints.
- **Medical Dashboard**: Upload interface with image preview and history list.
- **RAG Execution**: ChromaDB vector retrieval from a simulated medical dataset.
- **Multimodal Output**: Outputs AI diagnosis, similarity match scores, retrieved clinical reports, and confidence metrics.
- **Modern UI**: Clean, responsive, blue/white medical styling with smooth transitions.

## Production Deployment Steps

### Backend Deployment (Docker & Render/AWS)
1. **Dockerize**: Create a `Dockerfile` for the backend.
   ```dockerfile
   FROM python:3.10-slim
   WORKDIR /app
   COPY requirements.txt .
   RUN pip install --no-cache-dir -r requirements.txt
   COPY . .
   CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "80"]
   ```
2. **Database**: Switch `SQLALCHEMY_DATABASE_URL` in `database.py` to point to a managed PostgreSQL instance (e.g., AWS RDS or Supabase).
3. **Deploy**: Push the Docker image to a container registry and deploy via AWS ECS, Render, or Railway.

### Frontend Deployment (Vercel)
1. Push the `frontend` directory to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com/) and import the repository.
3. Configure the **Build Command** (`npm run build`) and **Output Directory** (`.next`).
4. Set Environment Variables (e.g., `NEXT_PUBLIC_API_URL` to point to your deployed backend URL).
5. Click **Deploy**. Vercel will automatically build and serve the Next.js app globally on their CDN.

### VLM / Model Scaling
- In production, instead of local `transformers` loading inside FastAPI, deploy the RAG and VLM (like LLaVA or a fine-tuned Medical LLM) onto dedicated GPU instances (e.g., AWS EC2 G4dn) or use managed APIs (e.g., OpenAI GPT-4V, Anthropic Claude 3.5 Sonnet) combined with Pinecone/Qdrant.
