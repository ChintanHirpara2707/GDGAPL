import React, { useState } from 'react';

export default function InsightCard({ insight }) {
  const [expanded, setExpanded] = useState(false);

  // Determine accent color
  let accentColor = 'text-gray-500';
  let indicatorColor = 'bg-gray-400';
  if (insight.insight_type === 'Coach Card') { accentColor = 'text-blue-600'; indicatorColor = 'bg-blue-500'; }
  if (insight.insight_type === 'Fan Card') { accentColor = 'text-yellow-600'; indicatorColor = 'bg-yellow-500'; }
  if (insight.insight_type === 'Prediction Card') { accentColor = 'text-red-600'; indicatorColor = 'bg-red-500'; }

  return (
    <div className="bg-neu-base shadow-neumorphic rounded-2xl p-6 transition-all duration-300">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          <span className={`w-3 h-3 rounded-full ${indicatorColor} shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]`}></span>
          <span className={`text-xs font-bold uppercase tracking-wider ${accentColor}`}>{insight.insight_type}</span>
        </div>
        <span className="text-xs px-3 py-1 bg-neu-base shadow-neumorphic-inset rounded-md text-gray-500 font-bold">
          {Math.round(insight.confidence * 100)}% Conf.
        </span>
      </div>
      
      <h3 className="text-xl font-bold text-gray-800 mb-3">{insight.headline}</h3>
      <p className="text-sm text-gray-600 mb-5 leading-relaxed font-medium">{insight.body}</p>
      
      <button 
        onClick={() => setExpanded(!expanded)}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold text-gray-600 transition-all ${expanded ? 'shadow-neumorphic-pressed text-gray-800' : 'shadow-neumorphic hover:text-gray-800'}`}
      >
        <span>Why?</span>
        <svg className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7"></path></svg>
      </button>

      {expanded && (
        <div className="mt-5 p-4 bg-neu-base shadow-neumorphic-inset rounded-xl text-sm text-gray-600 leading-relaxed">
          <span className="font-bold text-gray-700 block mb-2 uppercase tracking-wide text-xs">Data Citation:</span>
          {insight.data_used}
        </div>
      )}
    </div>
  );
}
