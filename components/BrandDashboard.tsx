import React, { useState } from 'react';
import { BrandKit } from '../types';
import { Type, Droplet, MessageSquare, Hash, Layers, Copy, Check, ExternalLink, Target, Users, TrendingUp, Heart, BookOpen, DollarSign } from 'lucide-react';

interface BrandDashboardProps {
  brandKit: BrandKit;
}

export const BrandDashboard: React.FC<BrandDashboardProps> = ({ brandKit }) => {
  const [activeTab, setActiveTab] = useState<'styles' | 'profile'>('profile');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedHex(text);
    setTimeout(() => setCopiedHex(null), 1500);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Tabs */}
      <div className="flex space-x-1 mb-6 bg-slate-900/50 p-1 rounded-xl border border-slate-800 w-fit">
        <button
          onClick={() => setActiveTab('profile')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'profile' 
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          Brand Profile
        </button>
        <button
          onClick={() => setActiveTab('styles')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'styles' 
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          Styles & Voice
        </button>
      </div>

      {activeTab === 'styles' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Colors Card */}
          <div className="bg-slate-900/40 border border-slate-700/50 rounded-xl p-6 backdrop-blur-md shadow-sm">
            <div className="flex items-center text-emerald-400 mb-5">
                <Droplet className="w-5 h-5 mr-2" />
                <h3 className="font-semibold text-sm tracking-wider uppercase">Color Vectors</h3>
            </div>
            <div className="space-y-3">
              {brandKit.colors.map((color, i) => (
                <div key={i} className="flex items-center justify-between group p-2 rounded-lg hover:bg-white/5 transition-all">
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-10 h-10 rounded-full shadow-lg border border-white/10 ring-2 ring-transparent group-hover:ring-white/20 transition-all cursor-pointer"
                      style={{ backgroundColor: color.hex }}
                      onClick={() => copyToClipboard(color.hex)}
                    />
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-slate-200">{color.name}</span>
                      <button 
                        onClick={() => copyToClipboard(color.hex)}
                        className="flex items-center text-xs text-slate-500 font-mono hover:text-emerald-400 transition-colors"
                      >
                        {color.hex}
                        {copiedHex === color.hex ? <Check className="w-3 h-3 ml-1" /> : <Copy className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />}
                      </button>
                    </div>
                  </div>
                  <span className="text-[10px] uppercase tracking-wider text-slate-500 bg-slate-800 px-2 py-1 rounded border border-slate-700">{color.usage}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Typography Card */}
          <div className="bg-slate-900/40 border border-slate-700/50 rounded-xl p-6 backdrop-blur-md shadow-sm">
            <div className="flex items-center text-indigo-400 mb-5">
              <Type className="w-5 h-5 mr-2" />
              <h3 className="font-semibold text-sm tracking-wider uppercase">Typography Tokens</h3>
            </div>
            <div className="space-y-5">
              {brandKit.fonts.map((font, i) => (
                <div key={i} className="relative pl-4 border-l-2 border-slate-700 group hover:border-indigo-500 transition-colors">
                  <p className="text-xl text-slate-200" style={{ fontFamily: font.name }}>{font.name}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-slate-400 font-mono bg-slate-800/50 px-2 py-0.5 rounded">{font.type}</span>
                    <span className="text-xs text-indigo-300/60 italic">{font.usage}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Voice Card */}
          <div className="bg-slate-900/40 border border-slate-700/50 rounded-xl p-6 backdrop-blur-md shadow-sm md:col-span-2 lg:col-span-1">
            <div className="flex items-center text-rose-400 mb-5">
              <MessageSquare className="w-5 h-5 mr-2" />
              <h3 className="font-semibold text-sm tracking-wider uppercase">Voice Embeddings</h3>
            </div>
            <div className="space-y-5">
                <div>
                    <h4 className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold mb-2">Traits</h4>
                    <div className="flex flex-wrap gap-2">
                    {brandKit.voice.tone.map((t, i) => (
                        <span key={i} className="px-2.5 py-1 bg-rose-500/10 text-rose-300 border border-rose-500/20 rounded-md text-xs font-medium">
                        {t}
                        </span>
                    ))}
                    </div>
                </div>
                <div>
                    <h4 className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold mb-2">Keywords</h4>
                    <div className="flex flex-wrap gap-2">
                    {brandKit.voice.keywords.map((k, i) => (
                        <span key={i} className="px-2.5 py-1 bg-slate-800 text-slate-300 rounded-full text-xs border border-slate-700">
                        #{k}
                        </span>
                    ))}
                    </div>
                </div>
            </div>
          </div>
        </div>
      ) : (
        /* --- STRATEGIC PROFILE TAB --- */
        <div className="space-y-6">
          
          {/* Section 1: Business Overview */}
          <div className="bg-slate-900/40 border border-slate-700/50 rounded-xl p-8 backdrop-blur-md">
            <div className="flex items-center text-cyan-400 mb-6 border-b border-slate-800 pb-4">
              <Target className="w-5 h-5 mr-3" />
              <h2 className="text-lg font-bold">Business Overview & Positioning</h2>
            </div>
            
            <div className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                  <h4 className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-2">Core Identity</h4>
                  <p className="text-slate-300 leading-relaxed bg-slate-800/30 p-4 rounded-lg border border-slate-700/50">
                    {brandKit.profile.businessOverview.coreIdentity}
                  </p>
                </div>
                <div className="bg-gradient-to-br from-green-900/10 to-transparent p-4 rounded-lg border border-green-500/10">
                   <h4 className="text-xs text-green-500 uppercase tracking-wider font-semibold mb-2 flex items-center">
                     <DollarSign className="w-3 h-3 mr-1" />
                     Financial Signal
                   </h4>
                   <p className="text-slate-200 font-bold text-lg leading-tight">
                     {brandKit.profile.businessOverview.revenueEstimate}
                   </p>
                   <p className="text-[10px] text-slate-500 mt-2">
                     *AI Estimated Revenue/Funding
                   </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-3">Market Positioning</h4>
                  <ul className="space-y-3">
                    <li className="flex gap-3">
                      <span className="bg-blue-500/10 text-blue-400 text-[10px] font-bold px-2 py-1 rounded h-fit mt-0.5">PRI</span>
                      <p className="text-sm text-slate-300">{brandKit.profile.businessOverview.positioning.primary}</p>
                    </li>
                    <li className="flex gap-3">
                      <span className="bg-purple-500/10 text-purple-400 text-[10px] font-bold px-2 py-1 rounded h-fit mt-0.5">SEC</span>
                      <p className="text-sm text-slate-300">{brandKit.profile.businessOverview.positioning.secondary}</p>
                    </li>
                    <li className="flex gap-3">
                      <span className="bg-slate-700/50 text-slate-400 text-[10px] font-bold px-2 py-1 rounded h-fit mt-0.5">TER</span>
                      <p className="text-sm text-slate-300">{brandKit.profile.businessOverview.positioning.tertiary}</p>
                    </li>
                  </ul>
                </div>
                <div>
                   <h4 className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-3">Competitive Advantages</h4>
                   <ul className="space-y-2">
                     {brandKit.profile.businessOverview.competitiveAdvantages.map((adv, i) => (
                       <li key={i} className="flex items-start text-sm text-slate-300">
                         <Check className="w-4 h-4 text-green-500 mr-2 mt-0.5 shrink-0" />
                         {adv}
                       </li>
                     ))}
                   </ul>
                </div>
              </div>

              <div>
                <h4 className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-3">Direct Competitors</h4>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-slate-800/30 p-3 rounded-lg border border-slate-700/30">
                    <span className="text-[10px] text-slate-500 block mb-1">LOCAL</span>
                    <ul className="text-sm text-slate-300 space-y-1">{brandKit.profile.businessOverview.competitors.local.map((c, i) => <li key={i}>• {c}</li>)}</ul>
                  </div>
                  <div className="bg-slate-800/30 p-3 rounded-lg border border-slate-700/30">
                    <span className="text-[10px] text-slate-500 block mb-1">NATIONAL</span>
                    <ul className="text-sm text-slate-300 space-y-1">{brandKit.profile.businessOverview.competitors.national.map((c, i) => <li key={i}>• {c}</li>)}</ul>
                  </div>
                  <div className="bg-slate-800/30 p-3 rounded-lg border border-slate-700/30">
                    <span className="text-[10px] text-slate-500 block mb-1">GLOBAL</span>
                    <ul className="text-sm text-slate-300 space-y-1">{brandKit.profile.businessOverview.competitors.global.map((c, i) => <li key={i}>• {c}</li>)}</ul>
                  </div>
                </div>

                {/* SWOT Deep Dive Section */}
                {brandKit.profile.businessOverview.competitors.deepDive && brandKit.profile.businessOverview.competitors.deepDive.length > 0 && (
                  <div className="mt-8 border-t border-slate-800 pt-6">
                    <h4 className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-4 flex items-center">
                      <Layers className="w-3 h-3 mr-2" />
                      Competitor Deep Dive (SWOT)
                    </h4>
                    <div className="space-y-6">
                      {brandKit.profile.businessOverview.competitors.deepDive.map((comp, idx) => (
                        <div key={idx} className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-5 hover:border-slate-600 transition-colors">
                           <div className="flex items-center mb-4 border-b border-slate-800/50 pb-3">
                              <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center mr-3 font-bold text-slate-300 text-sm shadow-inner">
                                {comp.name.charAt(0)}
                              </div>
                              <h5 className="font-bold text-slate-200 tracking-tight">{comp.name}</h5>
                           </div>
                           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {/* Strengths */}
                              <div className="bg-emerald-900/5 border border-emerald-500/10 rounded-lg p-3.5">
                                 <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider mb-2 block flex items-center">
                                   <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-1.5"></div>
                                   Strengths
                                 </span>
                                 <ul className="space-y-1.5">
                                   {comp.swot.strengths.map((s, i) => <li key={i} className="text-xs text-slate-400 leading-snug">• {s}</li>)}
                                 </ul>
                              </div>
                              {/* Weaknesses */}
                              <div className="bg-rose-900/5 border border-rose-500/10 rounded-lg p-3.5">
                                 <span className="text-[10px] font-bold text-rose-500 uppercase tracking-wider mb-2 block flex items-center">
                                   <div className="w-1.5 h-1.5 bg-rose-500 rounded-full mr-1.5"></div>
                                   Weaknesses
                                 </span>
                                 <ul className="space-y-1.5">
                                   {comp.swot.weaknesses.map((s, i) => <li key={i} className="text-xs text-slate-400 leading-snug">• {s}</li>)}
                                 </ul>
                              </div>
                              {/* Opportunities */}
                              <div className="bg-blue-900/5 border border-blue-500/10 rounded-lg p-3.5">
                                 <span className="text-[10px] font-bold text-blue-500 uppercase tracking-wider mb-2 block flex items-center">
                                   <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-1.5"></div>
                                   Opportunities
                                 </span>
                                 <ul className="space-y-1.5">
                                   {comp.swot.opportunities.map((s, i) => <li key={i} className="text-xs text-slate-400 leading-snug">• {s}</li>)}
                                 </ul>
                              </div>
                              {/* Threats */}
                              <div className="bg-amber-900/5 border border-amber-500/10 rounded-lg p-3.5">
                                 <span className="text-[10px] font-bold text-amber-500 uppercase tracking-wider mb-2 block flex items-center">
                                   <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-1.5"></div>
                                   Threats
                                 </span>
                                 <ul className="space-y-1.5">
                                   {comp.swot.threats.map((s, i) => <li key={i} className="text-xs text-slate-400 leading-snug">• {s}</li>)}
                                 </ul>
                              </div>
                           </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Section 2: Demographics */}
          <div className="bg-slate-900/40 border border-slate-700/50 rounded-xl p-8 backdrop-blur-md">
            <div className="flex items-center text-purple-400 mb-6 border-b border-slate-800 pb-4">
              <Users className="w-5 h-5 mr-3" />
              <h2 className="text-lg font-bold">Customer Demographics & Psychographics</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {brandKit.profile.customerDemographics.segments.map((seg, i) => (
                <div key={i} className="bg-slate-800/20 rounded-lg p-5 border border-slate-700/50 hover:border-purple-500/30 transition-colors">
                  <div className="flex justify-between items-center mb-3">
                    <h5 className="font-semibold text-slate-200">{seg.name}</h5>
                    <span className="bg-purple-500 text-white text-xs font-bold px-2 py-1 rounded">{seg.percentage}</span>
                  </div>
                  <p className="text-xs text-slate-400 mb-4 h-12">{seg.description}</p>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase font-semibold">Pain Points</span>
                    <ul className="mt-1 space-y-1">
                      {seg.painPoints.slice(0, 2).map((pp, idx) => (
                        <li key={idx} className="text-xs text-slate-300 flex items-start">
                          <span className="text-purple-500 mr-1.5">•</span>{pp}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Products & Services */}
          <div className="grid md:grid-cols-2 gap-6">
             <div className="bg-slate-900/40 border border-slate-700/50 rounded-xl p-6 backdrop-blur-md">
                <div className="flex items-center text-emerald-400 mb-4">
                  <TrendingUp className="w-5 h-5 mr-3" />
                  <h2 className="text-lg font-bold">Products & Growth</h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <span className="text-xs text-slate-500 uppercase font-semibold block mb-2">Top Revenue Generators</span>
                    <div className="flex flex-wrap gap-2">
                      {brandKit.profile.products.topRevenue.map((p, i) => (
                        <span key={i} className="px-3 py-1.5 bg-emerald-900/20 text-emerald-300 border border-emerald-500/20 rounded text-sm">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 uppercase font-semibold block mb-2">Emerging Growth Areas</span>
                    <ul className="space-y-1">
                      {brandKit.profile.products.emergingGrowth.map((g, i) => (
                        <li key={i} className="text-sm text-slate-300 flex items-center">
                          <ArrowRight className="w-3 h-3 text-emerald-500 mr-2" /> {g}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
             </div>

             {/* Section 4: Value Drivers */}
             <div className="bg-slate-900/40 border border-slate-700/50 rounded-xl p-6 backdrop-blur-md">
                <div className="flex items-center text-rose-400 mb-4">
                  <Heart className="w-5 h-5 mr-3" />
                  <h2 className="text-lg font-bold">Value Proposition</h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <span className="text-xs text-slate-500 uppercase font-semibold block mb-2">Primary Value Drivers</span>
                    <ul className="space-y-1">
                       {brandKit.profile.valueProposition.primaryValueDrivers.map((v, i) => (
                         <li key={i} className="text-sm text-slate-300 flex items-start">
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 mr-2"></span> {v}
                         </li>
                       ))}
                    </ul>
                  </div>
                  <div>
                     <span className="text-xs text-slate-500 uppercase font-semibold block mb-2">Emotional Benefits</span>
                     <div className="flex flex-wrap gap-2">
                        {brandKit.profile.valueProposition.emotionalBenefits.map((e, i) => (
                           <span key={i} className="px-3 py-1 bg-rose-900/20 text-rose-300 border border-rose-500/20 rounded-full text-xs">
                             {e}
                           </span>
                        ))}
                     </div>
                  </div>
                </div>
             </div>
          </div>

          {/* Section 5: Brand Story */}
          <div className="bg-slate-900/40 border border-slate-700/50 rounded-xl p-8 backdrop-blur-md">
            <div className="flex items-center text-amber-400 mb-6 border-b border-slate-800 pb-4">
               <BookOpen className="w-5 h-5 mr-3" />
               <h2 className="text-lg font-bold">The Brand Story</h2>
            </div>
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-amber-900/10 to-transparent p-5 rounded-xl border border-amber-500/10">
                <h4 className="text-xs text-amber-500 uppercase tracking-wider font-semibold mb-2">The Visionary Leap</h4>
                <p className="text-slate-300 italic leading-relaxed text-sm">"{brandKit.profile.story.visionaryLeap}"</p>
              </div>
              
              <div className="flex flex-col md:flex-row gap-8">
                 <div className="flex-1">
                    <h4 className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-2">Mission Statement</h4>
                    <p className="text-white font-medium text-lg">{brandKit.profile.story.missionStatement}</p>
                 </div>
                 <div className="flex-1">
                    <h4 className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-2">Brand Personality</h4>
                    <div className="flex items-center gap-3 mb-3">
                       <span className="text-sm font-bold text-slate-200">Archetype:</span>
                       <span className="bg-slate-800 text-white px-2 py-0.5 rounded text-sm">{brandKit.profile.story.archetype}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                       {brandKit.profile.story.personalityTraits.map((t, i) => (
                          <span key={i} className="text-xs text-slate-400 border border-slate-700 px-2 py-1 rounded">{t}</span>
                       ))}
                    </div>
                 </div>
              </div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

// Helper icon
function ArrowRight({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}