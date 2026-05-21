import React, { useState } from 'react';
import { useGemini } from '../hooks/useGemini';

export default function QueryBox({ matchData }) {
  const [query, setQuery] = useState('');
  const { queryMatch, loading, error } = useGemini();
  const [response, setResponse] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    const data = await queryMatch(query, matchData);
    setResponse(data);
  };

  return (
    <div className="bg-neu-base shadow-neumorphic rounded-3xl p-8">
      <h3 className="text-xl font-bold mb-6 flex items-center gap-3 text-gray-700 drop-shadow-sm">
        <span className="bg-neu-base shadow-neumorphic-sm p-2 rounded-full text-purple-500">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>
        </span>
        Ask CricIQ
      </h3>

      <div className="space-y-6">
        {response && !loading && (
          <div className="bg-neu-base shadow-neumorphic-inset rounded-2xl p-6 animate-fade-in">
            <p className="text-sm text-gray-700 font-medium leading-relaxed mb-4">
              {response.answer}
            </p>
            {response.citations && response.citations.length > 0 && (
              <div className="flex flex-wrap gap-3 mt-2 pt-4 border-t border-gray-300">
                <span className="text-xs font-bold text-gray-500 uppercase flex items-center">Citations:</span>
                {response.citations.map((cit, idx) => (
                  <span key={idx} className="text-[10px] px-3 py-1 bg-neu-base shadow-neumorphic-sm text-gray-600 font-bold rounded-full">
                    {cit}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {error && <div className="text-red-500 font-semibold text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="relative">
          <div className="bg-neu-base shadow-neumorphic-inset rounded-2xl p-2 relative">
            <textarea
              rows="3"
              placeholder="E.g., Why did GT slow down in the middle overs?"
              className="w-full bg-transparent p-4 pr-16 text-sm text-gray-800 font-medium placeholder-gray-400 focus:outline-none resize-none"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            ></textarea>
            
            <button 
              type="submit" 
              disabled={loading || !query.trim()}
              className="absolute right-4 bottom-4 w-10 h-10 flex items-center justify-center bg-neu-base shadow-neumorphic hover:shadow-neumorphic-sm active:shadow-neumorphic-pressed rounded-xl text-purple-600 transition-all disabled:opacity-50"
            >
              {loading ? (
                 <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                   <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                   <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                 </svg>
              ) : (
                <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
