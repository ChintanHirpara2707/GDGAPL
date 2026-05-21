import React, { useState } from 'react';
import { useGemini } from '../hooks/useGemini';

export default function PlayerSpotlight({ matchData }) {
  const [searchTerm, setSearchTerm] = useState('');
  const { fetchPlayerAnalysis, loading, error } = useGemini();
  const [analysis, setAnalysis] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    const data = await fetchPlayerAnalysis(searchTerm, matchData);
    setAnalysis(data);
  };

  const sparklineData = [20, 45, 10, 85, 30, 60, 5, 100, 40, 75];
  const maxVal = Math.max(...sparklineData);

  return (
    <div className="bg-neu-base shadow-neumorphic rounded-3xl p-8">
      <h3 className="text-xl font-bold mb-6 flex items-center gap-3 text-gray-700 drop-shadow-sm">
        <span className="bg-neu-base shadow-neumorphic-sm p-2 rounded-full text-mi-blue">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
        </span>
        Player Spotlight
      </h3>

      <form onSubmit={handleSearch} className="mb-8 relative flex gap-4">
        <input 
          type="text" 
          placeholder="Search player (e.g. Sai Sudharsan)"
          className="flex-1 bg-neu-base shadow-neumorphic-inset rounded-xl py-3 px-5 text-sm text-gray-800 font-medium placeholder-gray-400 focus:outline-none"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button 
          type="submit" 
          disabled={loading}
          className="bg-neu-base shadow-neumorphic hover:shadow-neumorphic-sm active:shadow-neumorphic-pressed rounded-xl px-6 text-sm font-bold text-gray-700 transition-all disabled:opacity-50"
        >
          {loading ? '...' : 'Analyze'}
        </button>
      </form>

      {error && <div className="text-red-500 text-sm mb-4 font-semibold">{error}</div>}

      {analysis && !loading && (
        <div className="space-y-6 animate-fade-in">
          <div className="flex items-center justify-between pb-2 border-b border-gray-300">
            <h4 className="font-black text-xl text-gray-800">{searchTerm}</h4>
            <div className="text-xs px-3 py-1 bg-neu-base shadow-neumorphic-sm text-green-600 font-bold rounded-md">In Form</div>
          </div>
          
          <div className="bg-neu-base shadow-neumorphic-inset rounded-2xl p-5">
            <h5 className="text-xs text-gray-500 uppercase font-black mb-2 tracking-widest">Current Form</h5>
            <p className="text-sm text-gray-700 font-medium">{analysis.current_form}</p>
          </div>

          <div className="bg-neu-base shadow-neumorphic-inset rounded-2xl p-5">
            <h5 className="text-xs text-gray-500 uppercase font-black mb-2 tracking-widest">Historical Trend</h5>
            <p className="text-sm text-gray-700 font-medium">{analysis.historical_trend}</p>
            
            <div className="mt-5 pt-4 border-t border-gray-300/50">
              <div className="text-xs text-gray-500 font-bold mb-3">LAST 10 INNINGS (MOCK)</div>
              <div className="flex items-end gap-2 h-16 w-full">
                {sparklineData.map((val, i) => (
                  <div 
                    key={i} 
                    className="flex-1 bg-neu-base shadow-neumorphic-sm rounded-t-sm relative group"
                    style={{ height: `${(val / maxVal) * 100}%` }}
                  >
                    <div className="absolute inset-0 bg-blue-500/10 rounded-t-sm"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-neu-base shadow-neumorphic rounded-2xl p-5 border-l-4 border-red-500">
            <h5 className="text-xs text-red-500 uppercase font-black mb-2 tracking-widest flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
              Bold Prediction
            </h5>
            <p className="text-sm text-gray-800 font-bold italic">"{analysis.bold_prediction}"</p>
          </div>
        </div>
      )}
    </div>
  );
}
