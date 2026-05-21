const express = require('express');
const router = express.Router();
const { GoogleGenAI } = require('@google/genai');

// Initialize Gemini client. 
// Requires GEMINI_API_KEY environment variable.
const ai = new GoogleGenAI({});

const SYSTEM_PROMPT = `You are a cricket analytics AI for IPL 2026.
Today's match: GT vs CSK, Match 66, Narendra Modi Stadium Ahmedabad.
GT won the toss... wait — CSK won toss and CHOSE TO BOWL (GT batting first).
GT are #2 in points table (playoffs confirmed). CSK are #7 (must-win).
Key narratives: Sai Sudharsan in blazing form. Rashid Khan is GT's trump card.
Ruturaj Gaikwad's low powerplay SR is CSK's weakness.
Dew expected — chasing team advantage.
Generate crisp, fan-friendly insights with data citations. Return JSON only.`;

router.post('/insights', async (req, res) => {
  try {
    const { matchState } = req.body;
    
    const prompt = `${SYSTEM_PROMPT}
    
Given raw match statistics, generate concise, fan-friendly insights. 
Always cite the specific data point that led to the insight. 
Return JSON with an array named "insights" containing fields: insight_type ("Coach Card", "Fan Card", "Prediction Card"), headline, body, data_used, confidence (0-1).
    
Match State:
${JSON.stringify(matchState, null, 2)}
    
Provide exactly 3 insights (one of each type).`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.0-flash',
        contents: prompt,
        config: {
            responseMimeType: "application/json"
        }
    });
    
    // The response text is guaranteed to be JSON since we requested JSON responseMimeType
    const text = response.text;
    res.json(JSON.parse(text));
  } catch (error) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: 'Failed to generate insights' });
  }
});

router.post('/player', async (req, res) => {
  try {
    const { playerName, matchState } = req.body;
    
    const prompt = `${SYSTEM_PROMPT}
    
Based on the following match state and historical knowledge, provide an analysis for the player: ${playerName}.
Return JSON with fields: current_form, historical_trend, bold_prediction.
    
Match State:
${JSON.stringify(matchState, null, 2)}`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.0-flash',
        contents: prompt,
        config: {
            responseMimeType: "application/json"
        }
    });
    
    res.json(JSON.parse(response.text));
  } catch (error) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: 'Failed to generate player analysis' });
  }
});

router.post('/query', async (req, res) => {
  try {
    const { query, matchState } = req.body;
    
    const prompt = `${SYSTEM_PROMPT}
    
Answer the following user query in plain-English based on the current match state. 
Be data-backed. Return JSON with fields: answer (plain text), citations (array of specific data points used as strings).
    
User Query: ${query}
    
Match State:
${JSON.stringify(matchState, null, 2)}`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.0-flash',
        contents: prompt,
        config: {
            responseMimeType: "application/json"
        }
    });
    
    res.json(JSON.parse(response.text));
  } catch (error) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: 'Failed to answer query' });
  }
});

module.exports = router;
