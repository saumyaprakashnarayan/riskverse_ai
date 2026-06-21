require('dotenv').config()
const router   = require('express').Router()
const Anthropic = require('@anthropic-ai/sdk')
const authMW   = require('../middleware/auth')

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

// In-memory cache — keyed by city, expires after 12 hours
const CACHE = {}
const TTL   = 12 * 60 * 60 * 1000

function cached(city) {
  const hit = CACHE[city]
  return hit && Date.now() - hit.ts < TTL ? hit.data : null
}

function buildPrompt(city) {
  return `You are RiskVerse AI, a precision risk intelligence system for Indian cities.

Today's date: June 13, 2026.

Your task: Analyse real-time community risk for ${city}, India.

Step 1 — Search the web for current information about ${city}:
• IMD (India Meteorological Department) monsoon forecasts and alerts for June 2026
• Recent flood warnings, waterlogging, or extreme weather events in ${city}
• Current heatwave conditions or heat health advisories
• Active disease outbreaks, vector-borne disease alerts (dengue, malaria, cholera)
• Recent major road accidents or traffic infrastructure issues
• Any other news from the past 2 weeks relevant to community risk in ${city}

Step 2 — Combine search findings with your knowledge of:
• ${city}'s geography (flood plains, rivers, elevation, coastal/inland location)
• Historical monsoon patterns — June is early monsoon season, flood risk rising
• Urban density, drainage infrastructure, sanitation, healthcare access
• Road accident hotspots and traffic patterns

Step 3 — Output ONLY a single valid JSON object. No markdown, no explanation text, nothing outside the JSON:

{
  "scores": {
    "flood":    <integer 0-100>,
    "heat":     <integer 0-100>,
    "disease":  <integer 0-100>,
    "accident": <integer 0-100>,
    "overall":  <integer 0-100>
  },
  "level": "<LOW|MEDIUM|HIGH|CRITICAL>",
  "alerts": [
    {
      "title":    "<concise alert title referencing current news>",
      "message":  "<2 sentences with specific local detail and current context from June 2026>",
      "severity": "<critical|high|medium|low>",
      "tag":      "<FLOOD|HEAT|DISEASE|ACCIDENT|AIR>"
    }
  ],
  "recommendations": [
    {
      "title":  "<insurance product name>",
      "desc":   "<why urgently needed based on current risk>",
      "risk":   "<peril type e.g. Flood Risk: 82/100>",
      "match":  "<XX% Match>",
      "color":  "<cyan|purple|orange>",
      "urgent": <true|false>
    }
  ],
  "trend": [
    { "month": "Jan", "flood": <int>, "heat": <int>, "disease": <int> },
    { "month": "Feb", "flood": <int>, "heat": <int>, "disease": <int> },
    { "month": "Mar", "flood": <int>, "heat": <int>, "disease": <int> },
    { "month": "Apr", "flood": <int>, "heat": <int>, "disease": <int> },
    { "month": "May", "flood": <int>, "heat": <int>, "disease": <int> },
    { "month": "Jun", "flood": <int>, "heat": <int>, "disease": <int> },
    { "month": "Jul", "flood": <int>, "heat": <int>, "disease": <int> },
    { "month": "Aug", "flood": <int>, "heat": <int>, "disease": <int> },
    { "month": "Sep", "flood": <int>, "heat": <int>, "disease": <int> },
    { "month": "Oct", "flood": <int>, "heat": <int>, "disease": <int> },
    { "month": "Nov", "flood": <int>, "heat": <int>, "disease": <int> },
    { "month": "Dec", "flood": <int>, "heat": <int>, "disease": <int> }
  ]
}

Scoring rules:
• June context: flood 40-70 (monsoon onset), heat 55-80 (pre-monsoon peak), disease 35-55 (rising)
• overall level: CRITICAL if overall>=75, HIGH if >=50, MEDIUM if >=25, else LOW
• Trend: flood peaks Jul-Sep, heat peaks Apr-Jun, disease peaks Jul-Oct
• Exactly 3 alerts and exactly 3 recommendations
• Use real river names, locality names, and insurer names (HDFC Ergo, Bajaj Allianz, Star Health, ICICI Lombard, New India, LIC)
• Alerts must reference actual current news you found, not generic statements`
}

async function fetchFromClaude(city) {
  const hit = cached(city)
  if (hit) return { ...hit, _source: 'cache' }

  console.log(`[AI] Running web-search inference for ${city}...`)

  // Server-side web search — Anthropic handles search execution
  // Loop handles pause_turn if the server-side search loop hits its iteration limit
  const messages = [{ role: 'user', content: buildPrompt(city) }]
  let finalText  = ''
  const MAX_ITERS = 5

  for (let i = 0; i < MAX_ITERS; i++) {
    const msg = await client.messages.create({
      model:      'claude-sonnet-4-6',
      max_tokens: 2000,
      tools:      [{ type: 'web_search_20260209', name: 'web_search' }],
      messages,
    })

    // Collect text blocks from this turn (there may also be server_tool_use / web_search_tool_result blocks)
    const text = msg.content.filter(b => b.type === 'text').map(b => b.text).join('')
    if (text) finalText = text   // keep latest non-empty text

    if (msg.stop_reason === 'end_turn') break

    if (msg.stop_reason === 'pause_turn') {
      // Server-side search hit iteration limit — append assistant turn and continue
      messages.push({ role: 'assistant', content: msg.content })
      continue
    }

    // Any other stop_reason — bail out
    break
  }

  if (!finalText) throw new Error('No text response from AI model')

  // Extract the JSON object (response may include brief preamble text)
  const jsonMatch = finalText.match(/\{[\s\S]*\}/)
  if (!jsonMatch) throw new Error('AI response contained no JSON object')

  const data = JSON.parse(jsonMatch[0])

  CACHE[city] = { data, ts: Date.now() }
  console.log(`[AI] Inference complete for ${city}`)

  return { ...data, _source: 'live' }
}

// GET /api/claude/risk-score  — requires JWT
router.get('/risk-score', authMW, async (req, res) => {
  const city = req.user.city || 'Mumbai'
  try {
    const data = await fetchFromClaude(city)
    res.json(data)
  } catch (err) {
    console.error('[AI] Inference error:', err.message)
    res.status(502).json({ error: 'AI inference unavailable', detail: err.message })
  }
})

// GET /api/claude/cache-status  — debug (no auth)
router.get('/cache-status', (_, res) => {
  const status = Object.entries(CACHE).map(([city, { ts }]) => ({
    city,
    cachedAt:  new Date(ts).toISOString(),
    expiresIn: Math.round((ts + TTL - Date.now()) / 60000) + ' min',
  }))
  res.json({ cities: status })
})

// DELETE /api/claude/cache  — force fresh scores on next request (no auth, demo only)
router.delete('/cache', (_, res) => {
  const count = Object.keys(CACHE).length
  Object.keys(CACHE).forEach(k => delete CACHE[k])
  res.json({ message: `Cleared ${count} cached cities` })
})

module.exports = router
