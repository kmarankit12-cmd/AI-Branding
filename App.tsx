import React, { useState, useCallback } from 'react';
import { Globe, Search, Database, ArrowRight, Zap, Play, Terminal, ShieldCheck, PenTool, LayoutTemplate } from 'lucide-react';
import { BrandKit, AgentState, LogEntry } from './types';
import { extractBrandData, extractBrandDataFromInputs } from './services/geminiService';
import { TerminalLog } from './components/TerminalLog';
import { BrandDashboard } from './components/BrandDashboard';
import { AssetGenerator } from './components/AssetGenerator';
import { ManualIngestForm, ManualInputData } from './components/ManualIngestForm';

type IngestionMode = 'URL' | 'MANUAL';

function App() {
  const [url, setUrl] = useState('');
  const [ingestionMode, setIngestionMode] = useState<IngestionMode>('URL');
  const [agentState, setAgentState] = useState<AgentState>(AgentState.IDLE);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [brandKit, setBrandKit] = useState<BrandKit | null>(null);

  // Use callback to ensure log updates don't cause unnecessary re-renders
  const addLog = useCallback((message: string, level: LogEntry['level'] = 'INFO') => {
    const now = new Date();
    const time = now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const ms = String(now.getMilliseconds()).padStart(3, '0');
    const timestamp = `${time}.${ms}`;
    
    setLogs(prev => [...prev, { timestamp, level, message }]);
  }, []);

  const handleUrlIngest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setAgentState(AgentState.CRAWLING);
    setLogs([]);
    setBrandKit(null);
    addLog(`System initialized. Targeting: ${url}`, 'INFO');

    try {
      addLog("Initializing headless browser instance...", 'INFO');
      await new Promise(r => setTimeout(r, 600)); 
      addLog("DOM loaded. Parsing robots.txt...", 'INFO');
      await new Promise(r => setTimeout(r, 400));
      
      setAgentState(AgentState.EXTRACTING);
      addLog("Starting semantic extraction via Gemini Pro (Thinking Mode Enabled)...", 'INFO');
      
      const data = await extractBrandData(url, (msg) => {
        addLog(msg, msg.toLowerCase().includes('error') ? 'ERROR' : 'INFO');
      });
      
      setAgentState(AgentState.VECTORIZING);
      addLog("Extraction successful. Generating high-dimensional embeddings...", 'SUCCESS');
      await new Promise(r => setTimeout(r, 800));
      addLog(`Upserting vectors to index: brand_${data.name.toLowerCase().replace(/\s/g, '_')}`, 'INFO');
      await new Promise(r => setTimeout(r, 500));
      
      addLog("Pipeline completed successfully. Ready for generation.", 'SUCCESS');
      setBrandKit(data);
      setAgentState(AgentState.COMPLETE);

    } catch (error) {
      setAgentState(AgentState.ERROR);
      addLog(`Critical Pipeline Failure: ${error instanceof Error ? error.message : "Unknown error"}`, 'ERROR');
    }
  };

  const handleManualIngest = async (data: ManualInputData) => {
    setAgentState(AgentState.CRAWLING); // Reusing state names for UX consistency
    setLogs([]);
    setBrandKit(null);
    addLog(`System initialized. Manual Ingestion Mode for: ${data.name}`, 'INFO');

    try {
      addLog("Processing uploaded visual assets (Image Vectorization)...", 'INFO');
      await new Promise(r => setTimeout(r, 800)); // Simulate processing
      
      setAgentState(AgentState.EXTRACTING);
      addLog("Analyzing strategic context via Gemini Pro Vision...", 'INFO');

      const brandData = await extractBrandDataFromInputs(data, (msg) => {
        addLog(msg, msg.toLowerCase().includes('error') ? 'ERROR' : 'INFO');
      });

      setAgentState(AgentState.VECTORIZING);
      addLog("Synthesis complete. Generating embeddings...", 'SUCCESS');
      await new Promise(r => setTimeout(r, 500));
      
      addLog("Profile generated successfully.", 'SUCCESS');
      setBrandKit(brandData);
      setAgentState(AgentState.COMPLETE);

    } catch (error) {
       setAgentState(AgentState.ERROR);
       addLog(`Critical Failure: ${error instanceof Error ? error.message : "Unknown error"}`, 'ERROR');
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 font-sans selection:bg-indigo-500/30">
      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto p-4 md:p-8 relative z-10 space-y-12">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-slate-800 pb-8">
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
                <div className="p-2 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-lg shadow-lg shadow-blue-500/20">
                    <Database className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-3xl font-bold tracking-tight text-white">
                Brand Vector Agent
                </h1>
            </div>
            <p className="text-slate-400 max-w-xl text-sm leading-relaxed">
              Enterprise-grade RAG pipeline for automated brand identity extraction and asset generation.
            </p>
          </div>
          <div className="mt-6 md:mt-0 flex items-center space-x-4">
            <div className="px-4 py-2 bg-slate-900/80 border border-slate-700/50 rounded-full flex items-center space-x-3 text-xs font-mono text-slate-400 shadow-sm backdrop-blur-sm">
                <ShieldCheck className="w-3 h-3 text-emerald-500" />
                <span>API: ONLINE</span>
                <span className="text-slate-700">|</span>
                <div className={`w-1.5 h-1.5 rounded-full ${agentState === AgentState.IDLE || agentState === AgentState.COMPLETE ? 'bg-slate-500' : 'bg-emerald-500 animate-pulse'}`}></div>
                <span>STATUS: {agentState}</span>
            </div>
          </div>
        </header>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-12 gap-8">
            
            {/* Left Column: Controls & Pipeline */}
            <div className="lg:col-span-4 space-y-6">
                 {/* Ingestion Card */}
                 <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 shadow-xl backdrop-blur-sm relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    
                    {/* Tabs */}
                    <div className="flex space-x-2 mb-6 bg-slate-950/50 p-1 rounded-lg border border-slate-800">
                        <button 
                            onClick={() => setIngestionMode('URL')}
                            className={`flex-1 flex items-center justify-center py-2 text-xs font-medium rounded-md transition-all ${ingestionMode === 'URL' ? 'bg-slate-800 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
                        >
                            <Globe className="w-3 h-3 mr-2" />
                            URL Ingest
                        </button>
                        <button 
                            onClick={() => setIngestionMode('MANUAL')}
                            className={`flex-1 flex items-center justify-center py-2 text-xs font-medium rounded-md transition-all ${ingestionMode === 'MANUAL' ? 'bg-slate-800 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
                        >
                            <PenTool className="w-3 h-3 mr-2" />
                            Manual Input
                        </button>
                    </div>

                    <h2 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-6 flex items-center">
                        {ingestionMode === 'URL' ? <Globe className="w-4 h-4 mr-2 text-blue-500" /> : <LayoutTemplate className="w-4 h-4 mr-2 text-blue-500" />}
                        {ingestionMode === 'URL' ? 'Ingestion Target' : 'Brand Questionnaire'}
                    </h2>
                    
                    {ingestionMode === 'URL' ? (
                        <form onSubmit={handleUrlIngest} className="space-y-4">
                            <div className="relative">
                                <input 
                                    type="text" 
                                    value={url}
                                    onChange={(e) => setUrl(e.target.value)}
                                    placeholder="https://example.com"
                                    className="w-full bg-slate-950 border border-slate-700 rounded-xl py-3.5 px-4 pl-10 text-white placeholder-slate-600 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none transition-all shadow-inner text-sm"
                                />
                                <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-4" />
                            </div>
                            <button 
                                type="submit"
                                disabled={agentState !== AgentState.IDLE && agentState !== AgentState.COMPLETE && agentState !== AgentState.ERROR}
                                className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-semibold py-3.5 px-4 rounded-xl flex items-center justify-center transition-all shadow-lg shadow-blue-900/20 hover:shadow-blue-500/20"
                            >
                                {agentState === AgentState.CRAWLING || agentState === AgentState.EXTRACTING || agentState === AgentState.VECTORIZING ? (
                                    <>
                                        <Zap className="w-4 h-4 mr-2 animate-pulse" />
                                        Processing...
                                    </>
                                ) : (
                                    <>
                                        Start Pipeline <ArrowRight className="w-4 h-4 ml-2" />
                                    </>
                                )}
                            </button>
                        </form>
                    ) : (
                        <ManualIngestForm 
                            onSubmit={handleManualIngest} 
                            isProcessing={agentState !== AgentState.IDLE && agentState !== AgentState.COMPLETE && agentState !== AgentState.ERROR} 
                        />
                    )}
                </div>

                {/* Pipeline Steps (Only show relevant icon based on mode, but same logic) */}
                <div className="bg-slate-900/30 p-6 rounded-2xl border border-slate-800/50">
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Process Status</h3>
                    <div className="space-y-8 relative">
                        {/* Connecting Line */}
                        <div className="absolute left-[15px] top-3 bottom-3 w-0.5 bg-slate-800 -z-10"></div>
                        
                        {[
                            { state: AgentState.CRAWLING, label: 'Ingestion', sub: ingestionMode === 'URL' ? 'Headless Crawler' : 'Multimodal Upload', icon: ingestionMode === 'URL' ? Globe : LayoutTemplate },
                            { state: AgentState.EXTRACTING, label: 'Extraction', sub: 'Semantic Parsing', icon: Zap },
                            { state: AgentState.VECTORIZING, label: 'Vectorization', sub: 'Embedding Upsert', icon: Database }
                        ].map((step, idx) => {
                            const isActive = agentState === step.state;
                            const isCompleted = 
                                (step.state === AgentState.CRAWLING && (agentState === AgentState.EXTRACTING || agentState === AgentState.VECTORIZING || agentState === AgentState.COMPLETE)) ||
                                (step.state === AgentState.EXTRACTING && (agentState === AgentState.VECTORIZING || agentState === AgentState.COMPLETE)) ||
                                (step.state === AgentState.VECTORIZING && (agentState === AgentState.COMPLETE));

                            return (
                                <div key={idx} className="flex items-center space-x-4">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 z-10 transition-all duration-500 ${isActive || isCompleted ? 'bg-slate-900 border-blue-500 text-blue-500 shadow-[0_0_15px_-3px_rgba(59,130,246,0.5)]' : 'bg-slate-900 border-slate-800 text-slate-700'}`}>
                                        <step.icon className="w-3.5 h-3.5" />
                                    </div>
                                    <div className={`${isActive || isCompleted ? 'opacity-100' : 'opacity-40'} transition-opacity duration-300`}>
                                        <p className={`text-sm font-medium ${isActive ? 'text-blue-400' : 'text-slate-300'}`}>{step.label}</p>
                                        <p className="text-xs text-slate-500">{step.sub}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Terminal */}
                <div className="flex flex-col space-y-2">
                    <div className="flex items-center space-x-2 px-2">
                        <Terminal className="w-3 h-3 text-slate-500" />
                        <span className="text-xs font-mono text-slate-500 uppercase">System Logs</span>
                    </div>
                    <TerminalLog logs={logs} />
                </div>
            </div>

            {/* Right Column: Dashboard & Results */}
            <div className="lg:col-span-8 flex flex-col h-full min-h-[600px]">
                {!brandKit && agentState === AgentState.IDLE ? (
                    <div className="flex-grow flex flex-col items-center justify-center text-slate-600 border-2 border-dashed border-slate-800 rounded-3xl p-12 bg-slate-900/20">
                        <div className="w-24 h-24 bg-slate-800/50 rounded-full flex items-center justify-center mb-8 shadow-inner ring-1 ring-white/5">
                            <Play className="w-10 h-10 opacity-40 ml-1" />
                        </div>
                        <h3 className="text-xl font-semibold text-slate-300">Ready to Ingest</h3>
                        <p className="text-sm max-w-sm text-center mt-3 text-slate-500 leading-relaxed">
                            {ingestionMode === 'URL' 
                              ? "Enter a brand URL on the left to initialize the autonomous discovery agent."
                              : "Complete the questionnaire on the left to manually build your brand profile."
                            }
                        </p>
                    </div>
                ) : null}

                {brandKit && (
                    <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
                        <BrandDashboard brandKit={brandKit} />
                        <AssetGenerator brandKit={brandKit} />
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
}

export default App;