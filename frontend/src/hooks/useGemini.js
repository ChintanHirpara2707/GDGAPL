import { useState } from 'react';

const API_URL = 'http://localhost:8080/api/gemini';

export function useGemini() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchInsights = async (matchState) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_URL}/insights`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ matchState })
      });
      if (!response.ok) throw new Error('Failed to fetch insights');
      return await response.json();
    } catch (err) {
      setError(err.message);
      return { insights: [] }; // Return fallback
    } finally {
      setLoading(false);
    }
  };

  const fetchPlayerAnalysis = async (playerName, matchState) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_URL}/player`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ playerName, matchState })
      });
      if (!response.ok) throw new Error('Failed to fetch player analysis');
      return await response.json();
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const queryMatch = async (query, matchState) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_URL}/query`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, matchState })
      });
      if (!response.ok) throw new Error('Failed to fetch query response');
      return await response.json();
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { fetchInsights, fetchPlayerAnalysis, queryMatch, loading, error };
}
