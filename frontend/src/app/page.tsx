import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] bg-gradient-to-br from-blue-50 to-white text-center px-4">
      <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
        Next-Generation <span className="text-blue-600">Medical AI</span> Diagnosis
      </h1>
      <p className="text-lg md:text-xl text-slate-600 max-w-3xl mb-10">
        A Retrieval-Augmented Vision-Language System. Upload medical images, retrieve similar past cases, 
        and generate highly accurate, context-aware AI diagnoses instantly.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4">
        <Link href="/dashboard" className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-700 hover:-translate-y-0.5 transition-all">
          Get Started
        </Link>
        <Link href="#features" className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg shadow border border-blue-100 hover:bg-blue-50 hover:-translate-y-0.5 transition-all">
          Learn More
        </Link>
      </div>

      <div id="features" className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4 mx-auto text-2xl">
            🔍
          </div>
          <h3 className="text-xl font-bold mb-2">Vector Retrieval</h3>
          <p className="text-slate-600 text-sm">Uses advanced embeddings to find the most relevant past cases from vector databases (ChromaDB).</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4 mx-auto text-2xl">
            🧠
          </div>
          <h3 className="text-xl font-bold mb-2">Vision-Language Model</h3>
          <p className="text-slate-600 text-sm">Processes both imagery and clinical reports through VLM architecture to produce explainable diagnoses.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4 mx-auto text-2xl">
            🛡️
          </div>
          <h3 className="text-xl font-bold mb-2">High Accuracy</h3>
          <p className="text-slate-600 text-sm">RAG drastically reduces hallucination by grounding the AI in factual, retrieved medical data.</p>
        </div>
      </div>
    </div>
  );
}
