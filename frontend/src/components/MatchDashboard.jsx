import React, { useEffect, useState } from 'react';
import InsightCard from './InsightCard';
import { useGemini } from '../hooks/useGemini';

export default function MatchDashboard({ matchData }) {
  const [displayScore, setDisplayScore] = useState(0);
  const { fetchInsights, loading, error } = useGemini();
  const [insights, setInsights] = useState([]);

  // Animated score effect
  useEffect(() => {
    let current = 0;
    const target = matchData.score?.runs || 0;
    if (target === 0) {
      setDisplayScore(0);
      return;
    }
    const interval = setInterval(() => {
      current += Math.ceil((target - current) / 10) || 1;
      if (current >= target) {
        setDisplayScore(target);
        clearInterval(interval);
      } else {
        setDisplayScore(current);
      }
    }, 30);
    return () => clearInterval(interval);
  }, [matchData]);

  useEffect(() => {
    const loadInsights = async () => {
      const data = await fetchInsights(matchData);
      if (data?.insights) {
        setInsights(data.insights);
      }
    };
    loadInsights();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); 

  return (
    <div className="space-y-8">
      {/* Physical Dashboard Panel */}
      <div className="bg-neu-base shadow-neumorphic rounded-3xl p-8 relative overflow-hidden">
        
        <div className="flex justify-between items-center mb-8 relative z-10">
          <div className="text-sm font-bold text-gray-500 tracking-widest uppercase">IPL 2026 Match 66</div>
          <div className="text-sm px-4 py-2 bg-neu-base shadow-neumorphic-inset rounded-full text-gray-700 font-semibold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_5px_rgba(239,68,68,0.8)]"></span>
            Overs: <span className="font-black text-gray-900">{matchData.score?.overs || "0.0"}</span>
          </div>
        </div>

        {/* Recessed Screen Area for Scores */}
        <div className="bg-neu-base shadow-neumorphic-inset rounded-2xl p-6 mb-8 relative z-10 flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-bold mb-2 drop-shadow-sm" style={{color: matchData.teams.GT.color}}>GT</h2>
            <div className="text-6xl font-black tabular-nums tracking-tighter flex items-end leading-none text-gray-800 text-shadow-sm">
              {displayScore}<span className="text-4xl text-gray-400 mb-1 font-bold">/{matchData.score?.wickets || 0}</span>
            </div>
            <p className="text-gray-500 mt-3 font-medium">CRR: <span className="text-gray-800 font-bold">{matchData.current_run_rate || "0.0"}</span></p>
          </div>
          
          <div className="text-right">
            <h2 className="text-2xl font-bold opacity-80 mb-2" style={{color: matchData.teams.CSK.color}}>CSK</h2>
            <div className="text-3xl font-bold text-gray-400 tabular-nums leading-none">
              Yet to bat
            </div>
            <p className="mt-4 bg-neu-base shadow-neumorphic-sm px-4 py-2 rounded-lg inline-block text-sm font-bold text-gray-600">
              {matchData.toss}
            </p>
          </div>
        </div>

        {/* Embossed Player Stats */}
        <div className="grid grid-cols-2 gap-6 relative z-10">
          <div className="bg-neu-base shadow-neumorphic-sm rounded-xl p-4">
            <h4 className="text-xs text-gray-400 uppercase font-bold mb-3 tracking-wider">Batting (GT)</h4>
            <div className="flex justify-between mb-2">
              <span className="font-bold text-gray-700">Sai Sudharsan</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span className="text-sm font-medium">Shubman Gill</span>
            </div>
          </div>
          <div className="bg-neu-base shadow-neumorphic-sm rounded-xl p-4 text-right">
            <h4 className="text-xs text-gray-400 uppercase font-bold mb-3 tracking-wider">Bowling (CSK)</h4>
            <div className="flex justify-between mb-2">
              <span className="text-xs text-gray-500"></span>
              <span className="font-bold text-gray-700">Opening Bowler</span>
            </div>
          </div>
        </div>
      </div>

      {/* AI Insights Section */}
      <div className="mt-10">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-gray-700 drop-shadow-sm">
          <span className="bg-neu-base shadow-neumorphic-sm p-2 rounded-full text-cricket-gold">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
          </span>
          Live AI Insights
        </h3>
        
        {loading && (
          <div className="flex gap-3 justify-center py-12 bg-neu-base shadow-neumorphic-inset rounded-2xl">
            <div className="w-4 h-4 bg-gray-400 rounded-full shadow-neumorphic-sm animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-4 h-4 bg-gray-400 rounded-full shadow-neumorphic-sm animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-4 h-4 bg-gray-400 rounded-full shadow-neumorphic-sm animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        )}
        
        {error && (
          <div className="text-red-500 p-4 bg-neu-base shadow-neumorphic-inset rounded-2xl text-sm font-semibold">
            {error}
          </div>
        )}

        {!loading && !error && insights.length > 0 && (
          <div className="grid gap-6">
            {insights.map((insight, idx) => (
              <InsightCard key={idx} insight={insight} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
