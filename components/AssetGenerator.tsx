import React, { useState } from 'react';
import { BrandKit } from '../types';
import { generateAsset } from '../services/geminiService';
import { Sparkles, Send, Copy, Check, Loader2, RefreshCw } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface AssetGeneratorProps {
  brandKit: BrandKit;
}

export const AssetGenerator: React.FC<AssetGeneratorProps> = ({ brandKit }) => {
  const [assetType, setAssetType] = useState('Social Media Post');
  const [instruction, setInstruction] = useState('');
  const [generatedContent, setGeneratedContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!instruction) return;
    setIsGenerating(true);
    setGeneratedContent(''); // Clear previous content to show it's working
    try {
      const result = await generateAsset(brandKit, instruction, assetType);
      setGeneratedContent(result);
    } catch (error) {
      console.error(error);
      setGeneratedContent("Error generating content. Please check system logs and try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const suggestions = [
    "Announce a flash sale for the weekend",
    "Explain our sustainability efforts",
    "Welcome a new team member",
    "Launch a new product line"
  ];

  return (
    <div className="mt-12 border-t border-slate-800 pt-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <div className="flex items-center mb-8 space-x-4">
        <div className="p-3 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-xl border border-white/5">
            <Sparkles className="w-6 h-6 text-purple-400" />
        </div>
        <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Generative Studio</h2>
            <p className="text-slate-400 text-sm">Create on-brand assets using the vectorized context.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Input Control */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900/50 rounded-xl p-1 border border-slate-800 grid grid-cols-2 gap-1">
            {['Social Media Post', 'Landing Page Hero', 'Email Newsletter', 'Ad Copy'].map((type) => (
                <button 
                    key={type}
                    onClick={() => setAssetType(type)}
                    className={`px-3 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                        assetType === type 
                        ? 'bg-slate-800 text-white shadow-sm ring-1 ring-white/10' 
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                    }`}
                >
                    {type}
                </button>
            ))}
          </div>

          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl opacity-20 group-hover:opacity-40 transition duration-500 blur"></div>
            <div className="relative bg-slate-900 rounded-xl border border-slate-700 overflow-hidden">
                <textarea
                value={instruction}
                onChange={(e) => setInstruction(e.target.value)}
                placeholder={`Describe the ${assetType.toLowerCase()}...`}
                className="w-full h-48 bg-transparent text-slate-200 p-5 placeholder-slate-500 focus:outline-none resize-none text-sm leading-relaxed"
                />
                
                {/* Suggestions */}
                <div className="px-4 py-3 bg-slate-950/50 border-t border-slate-800/50 flex flex-wrap gap-2">
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold py-1">Try:</span>
                    {suggestions.map((s, i) => (
                        <button 
                            key={i} 
                            onClick={() => setInstruction(s)}
                            className="text-xs text-indigo-400 hover:text-indigo-300 hover:underline cursor-pointer bg-indigo-500/5 px-2 py-0.5 rounded-full border border-indigo-500/10"
                        >
                            {s}
                        </button>
                    ))}
                </div>
            </div>
          </div>
          
          <button
            onClick={handleGenerate}
            disabled={isGenerating || !instruction}
            className="w-full group bg-white text-slate-950 hover:bg-indigo-50 disabled:opacity-50 disabled:hover:bg-white px-6 py-3.5 rounded-xl text-sm font-bold flex items-center justify-center transition-all shadow-[0_0_20px_-5px_rgba(255,255,255,0.3)] hover:shadow-[0_0_25px_-5px_rgba(255,255,255,0.5)]"
          >
            {isGenerating ? (
              <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin text-indigo-600" />
                  Running Generation Pipeline...
              </>
            ) : (
              <>
                  <Send className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
                  Generate Asset
              </>
            )}
          </button>
        </div>

        {/* Output Display */}
        <div className="lg:col-span-7">
            <div className="h-full bg-slate-900 border border-slate-800 rounded-xl flex flex-col relative overflow-hidden shadow-2xl">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10">
                    <div className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${generatedContent ? 'bg-green-500' : 'bg-slate-600'}`}></div>
                        <h3 className="text-slate-400 text-xs font-medium uppercase tracking-wider">
                            {isGenerating ? 'Streaming Output...' : 'Generated Result'}
                        </h3>
                    </div>
                    {generatedContent && !isGenerating && (
                    <div className="flex items-center space-x-2">
                        <button
                            onClick={handleGenerate}
                            className="text-slate-500 hover:text-white transition-colors p-2 hover:bg-slate-800 rounded-lg"
                            title="Regenerate"
                        >
                            <RefreshCw className="w-4 h-4" />
                        </button>
                        <button
                            onClick={copyToClipboard}
                            className="text-slate-500 hover:text-white transition-colors p-2 hover:bg-slate-800 rounded-lg"
                            title="Copy to clipboard"
                        >
                            {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                        </button>
                    </div>
                    )}
                </div>
                
                {/* Content Area */}
                <div className="flex-grow p-8 overflow-y-auto bg-gradient-to-b from-slate-900 to-slate-900/50">
                    {generatedContent ? (
                        <div className="prose prose-invert prose-sm max-w-none prose-headings:text-slate-200 prose-p:text-slate-300 prose-a:text-indigo-400 prose-strong:text-white">
                            <ReactMarkdown>{generatedContent}</ReactMarkdown>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-slate-700 space-y-4 py-12">
                            <div className="w-20 h-20 border border-dashed border-slate-800 rounded-2xl flex items-center justify-center bg-slate-900/50">
                                <Sparkles className="w-8 h-8 opacity-20" />
                            </div>
                            <p className="text-sm font-medium">Waiting for instructions...</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};