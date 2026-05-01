"use client";

import { useState, useEffect } from 'react';
import api from '@/lib/api';

interface RetrievedCase {
  id: number;
  case_filename: string;
  similarity_score: string;
  report_text: string;
}

interface DiagnosisResult {
  id: number;
  filename: string;
  upload_date: string;
  diagnosis: string;
  explanation: string;
  confidence: string;
  retrieved_cases: RetrievedCase[];
}

export default function Dashboard() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [history, setHistory] = useState<DiagnosisResult[]>([]);
  const [activeTab, setActiveTab] = useState<'upload' | 'history'>('upload');

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await api.get('/history');
      setHistory(res.data);
    } catch (err) {
      console.error("Failed to fetch history", err);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setResult(null); // Clear previous result
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await api.post('/upload-image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResult(res.data);
      fetchHistory(); // Refresh history
    } catch (err) {
      console.error("Upload failed", err);
      alert("Failed to upload and process image.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex space-x-4 mb-8 border-b border-slate-200">
        <button
          onClick={() => setActiveTab('upload')}
          className={`pb-4 px-2 font-semibold ${activeTab === 'upload' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
        >
          New Diagnosis
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`pb-4 px-2 font-semibold ${activeTab === 'history' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
        >
          History ({history.length})
        </button>
      </div>

      {activeTab === 'upload' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upload Section */}
          <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-fit">
            <h2 className="text-xl font-bold mb-4">Upload Scan</h2>
            <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center hover:bg-slate-50 transition cursor-pointer relative">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              {preview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={preview} alt="Preview" className="mx-auto max-h-48 object-contain rounded-lg" />
              ) : (
                <div className="text-slate-500 flex flex-col items-center">
                  <span className="text-4xl mb-2">📁</span>
                  <p>Click or drag image here</p>
                  <p className="text-xs mt-1 text-slate-400">Supports JPG, PNG, DICOM (converted)</p>
                </div>
              )}
            </div>
            <button
              onClick={handleUpload}
              disabled={!file || loading}
              className="w-full mt-6 py-3 bg-blue-600 text-white rounded-lg font-semibold shadow hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
            >
              {loading ? (
                <span className="animate-pulse">Processing with AI...</span>
              ) : (
                'Generate Diagnosis'
              )}
            </button>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2 space-y-6">
            {loading && (
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center animate-pulse">
                <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
                <h3 className="text-lg font-semibold text-slate-700">Retrieving similar cases & analyzing...</h3>
                <p className="text-slate-500 text-sm mt-2">Our RAG pipeline is comparing your scan against thousands of verified records.</p>
              </div>
            )}

            {result && !loading && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-blue-100 mb-6">
                  <div className="flex justify-between items-start mb-4">
                    <h2 className="text-2xl font-bold text-slate-900">AI Diagnosis</h2>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      result.confidence.includes('High') ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      Confidence: {result.confidence}
                    </span>
                  </div>
                  <p className="text-xl text-blue-800 font-medium mb-4">{result.diagnosis}</p>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <h4 className="font-semibold text-slate-700 mb-2">Explanation & Clinical Details</h4>
                    <p className="text-slate-600 whitespace-pre-wrap">{result.explanation}</p>
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-4 text-slate-800">Retrieved Similar Cases</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {result.retrieved_cases.map((caseItem, idx) => (
                    <div key={idx} className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition">
                      <div className="flex justify-between items-center mb-3">
                        <a 
                          href={`https://images.google.com/search?q=${encodeURIComponent(caseItem.report_text)}`} 
                          target="_blank" 
                          rel="noreferrer"
                          className="font-mono text-sm text-blue-600 hover:text-blue-800 hover:underline flex items-center gap-1"
                          title="Click to view reference images"
                        >
                          📎 {caseItem.case_filename}
                        </a>
                        <span className="text-xs font-bold px-2 py-1 bg-blue-50 text-blue-700 rounded-lg">
                          {caseItem.similarity_score} Match
                        </span>
                      </div>
                      <p className="text-sm text-slate-700 line-clamp-4">{caseItem.report_text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {!result && !loading && (
              <div className="bg-slate-50 p-12 rounded-2xl border border-slate-200 border-dashed text-center flex flex-col items-center justify-center text-slate-500 h-full">
                <span className="text-4xl mb-4">📊</span>
                <p>Upload a scan to view AI analysis and similar past cases.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'history' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {history.length === 0 ? (
            <p className="text-slate-500 col-span-full">No previous cases found.</p>
          ) : (
            history.map((item) => (
              <div key={item.id} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs text-slate-400">{new Date(item.upload_date).toLocaleDateString()}</span>
                  <span className="text-xs font-semibold px-2 py-1 bg-slate-100 rounded text-slate-600">
                    {item.confidence}
                  </span>
                </div>
                <h3 className="font-bold text-lg mb-2 text-slate-800 line-clamp-2">{item.diagnosis}</h3>
                <p className="text-sm text-slate-500 mb-4 line-clamp-3">{item.explanation}</p>
                <button 
                  onClick={() => {
                    setResult(item);
                    setActiveTab('upload');
                  }}
                  className="text-blue-600 text-sm font-semibold hover:underline"
                >
                  View Details &rarr;
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
