import React, { useState, useRef } from 'react';
import { Upload, FileText, Image as ImageIcon, X, ArrowRight, Zap, AlertCircle } from 'lucide-react';

interface ManualIngestFormProps {
  onSubmit: (data: ManualInputData) => void;
  isProcessing: boolean;
}

export interface ManualInputData {
  name: string;
  products: string;
  customers: string;
  location: string;
  visuals: { mimeType: string; data: string; name: string }[];
  documents: { mimeType: string; data: string; name: string }[];
}

export const ManualIngestForm: React.FC<ManualIngestFormProps> = ({ onSubmit, isProcessing }) => {
  const [formData, setFormData] = useState({
    name: '',
    products: '',
    customers: '',
    location: ''
  });

  const [visuals, setVisuals] = useState<{ mimeType: string; data: string; name: string }[]>([]);
  const [documents, setDocuments] = useState<{ mimeType: string; data: string; name: string }[]>([]);
  const [errors, setErrors] = useState<string[]>([]);

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        // Remove data url prefix (e.g., "data:image/jpeg;base64,")
        const base64 = result.split(',')[1];
        resolve(base64);
      };
      reader.onerror = error => reject(error);
    });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'visuals' | 'documents') => {
    if (!e.target.files) return;
    const files = Array.from(e.target.files);
    
    const processedFiles = await Promise.all(files.map(async (file) => ({
      name: file.name,
      mimeType: file.type,
      data: await fileToBase64(file)
    })));

    if (type === 'visuals') {
      setVisuals(prev => [...prev, ...processedFiles]);
    } else {
      setDocuments(prev => [...prev, ...processedFiles]);
    }
  };

  const removeFile = (index: number, type: 'visuals' | 'documents') => {
    if (type === 'visuals') {
      setVisuals(prev => prev.filter((_, i) => i !== index));
    } else {
      setDocuments(prev => prev.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = [];
    if (!formData.name) newErrors.push("Brand Name is required");
    if (!formData.products) newErrors.push("Products/Services is required");
    if (!formData.customers) newErrors.push("Customer description is required");
    if (!formData.location) newErrors.push("Location is required");
    if (visuals.length === 0) newErrors.push("At least one visual asset (screenshot, logo, etc.) is required");

    if (newErrors.length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors([]);
    onSubmit({ ...formData, visuals, documents });
  };

  return (
    <div className="space-y-6">
       {errors.length > 0 && (
        <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-3">
          <div className="flex items-center text-red-400 mb-2">
            <AlertCircle className="w-4 h-4 mr-2" />
            <span className="text-sm font-bold">Please complete required fields</span>
          </div>
          <ul className="list-disc list-inside text-xs text-red-300 space-y-1">
            {errors.map((err, i) => <li key={i}>{err}</li>)}
          </ul>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Basic Info */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Brand Name *</label>
            <input 
              type="text" 
              name="name" 
              value={formData.name} 
              onChange={handleTextChange}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg py-2.5 px-3 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm"
              placeholder="e.g. Acme Corp"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Products / Services *</label>
            <input 
              type="text" 
              name="products" 
              value={formData.products} 
              onChange={handleTextChange}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg py-2.5 px-3 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm"
              placeholder="e.g. High-end coffee beans subscription"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Target Customers *</label>
              <input 
                type="text" 
                name="customers" 
                value={formData.customers} 
                onChange={handleTextChange}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg py-2.5 px-3 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm"
                placeholder="e.g. Remote workers, ages 25-40"
              />
            </div>
             <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Location *</label>
              <input 
                type="text" 
                name="location" 
                value={formData.location} 
                onChange={handleTextChange}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg py-2.5 px-3 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm"
                placeholder="e.g. Austin, TX (or Global)"
              />
            </div>
          </div>
        </div>

        {/* Visuals Upload (Required) */}
        <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-4">
          <div className="flex justify-between items-center mb-3">
             <div>
                <label className="block text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center">
                  <ImageIcon className="w-3 h-3 mr-2" />
                  Brand Visuals (Required)
                </label>
                <p className="text-[10px] text-slate-500 mt-1">Upload screenshots, logos, or posters.</p>
             </div>
             <label className="cursor-pointer bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs px-3 py-1.5 rounded-lg border border-slate-700 transition-colors flex items-center">
                <Upload className="w-3 h-3 mr-2" />
                Add Images
                <input type="file" multiple accept="image/*" onChange={(e) => handleFileUpload(e, 'visuals')} className="hidden" />
             </label>
          </div>
          
          {visuals.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {visuals.map((file, i) => (
                <div key={i} className="bg-slate-900 border border-slate-700 rounded-md px-2 py-1 flex items-center text-xs text-slate-300">
                  <span className="truncate max-w-[100px]">{file.name}</span>
                  <button type="button" onClick={() => removeFile(i, 'visuals')} className="ml-2 text-slate-500 hover:text-red-400">
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-4 border-2 border-dashed border-slate-800 rounded-lg">
               <span className="text-xs text-slate-600">No visuals uploaded</span>
            </div>
          )}
        </div>

        {/* Documents Upload (Optional) */}
        <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-4">
           <div className="flex justify-between items-center mb-3">
             <div>
                <label className="block text-xs font-bold text-blue-400 uppercase tracking-wider flex items-center">
                  <FileText className="w-3 h-3 mr-2" />
                  Brand Docs (Optional)
                </label>
                <p className="text-[10px] text-slate-500 mt-1">Pitch decks, profiles, or mission statements.</p>
             </div>
             <label className="cursor-pointer bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs px-3 py-1.5 rounded-lg border border-slate-700 transition-colors flex items-center">
                <Upload className="w-3 h-3 mr-2" />
                Add Docs
                <input type="file" multiple accept=".pdf,.txt,.md,.doc,.docx" onChange={(e) => handleFileUpload(e, 'documents')} className="hidden" />
             </label>
          </div>

           {documents.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {documents.map((file, i) => (
                <div key={i} className="bg-slate-900 border border-slate-700 rounded-md px-2 py-1 flex items-center text-xs text-slate-300">
                  <span className="truncate max-w-[100px]">{file.name}</span>
                  <button type="button" onClick={() => removeFile(i, 'documents')} className="ml-2 text-slate-500 hover:text-red-400">
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-4 border-2 border-dashed border-slate-800 rounded-lg">
               <span className="text-xs text-slate-600">No documents uploaded</span>
            </div>
          )}
        </div>

        <button 
            type="submit"
            disabled={isProcessing}
            className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-semibold py-3.5 px-4 rounded-xl flex items-center justify-center transition-all shadow-lg shadow-blue-900/20 hover:shadow-blue-500/20"
        >
            {isProcessing ? (
                <>
                    <Zap className="w-4 h-4 mr-2 animate-pulse" />
                    Analyzing Inputs...
                </>
            ) : (
                <>
                    Generate Brand Profile <ArrowRight className="w-4 h-4 ml-2" />
                </>
            )}
        </button>
      </form>
    </div>
  );
};