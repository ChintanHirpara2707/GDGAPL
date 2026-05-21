import React from 'react';
import MatchDashboard from './components/MatchDashboard';
import PlayerSpotlight from './components/PlayerSpotlight';
import QueryBox from './components/QueryBox';
import mockMatch from './data/mockMatch.json';

function App() {
  return (
    <div className="min-h-screen bg-neu-base text-neu-text pb-12 font-sans selection:bg-cricket-gold selection:text-black">
      {/* Header */}
      <header className="p-4 sticky top-0 z-50 bg-neu-base shadow-neumorphic-sm mb-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-700 flex items-center gap-2 drop-shadow-sm">
            🏏 CricIQ 
            <span className="hidden sm:inline text-sm font-normal text-gray-500 ml-2">
              | AI Cricket Insights Engine
            </span>
          </h1>
          <div className="flex gap-4">
            <span className="px-3 py-1 bg-neu-base shadow-neumorphic-inset rounded-full text-xs font-bold text-red-500 uppercase tracking-wide flex items-center">
              <span className="inline-block w-2 h-2 bg-red-500 rounded-full animate-pulse mr-2"></span>
              Live match
            </span>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Match Dashboard & AI Insights */}
        <div className="lg:col-span-2 space-y-8">
          <MatchDashboard matchData={mockMatch} />
        </div>
        
        {/* Right Column: Player Spotlight & Query Box */}
        <div className="space-y-8">
          <PlayerSpotlight matchData={mockMatch} />
          <QueryBox matchData={mockMatch} />
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-4 mt-16 text-center text-sm text-gray-500 pt-6 flex justify-center">
        <div className="bg-neu-base shadow-neumorphic-inset px-6 py-2 rounded-full inline-block font-semibold">
          Built for APL 2026 Hackathon • Powered by Gemini 2.0 Flash
        </div>
      </footer>
    </div>
  );
}

export default App;
