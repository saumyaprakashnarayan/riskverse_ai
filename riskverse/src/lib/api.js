const BASE = '/api'

function getToken() {
  return localStorage.getItem('rv_token')
}

async function request(method, path, body) {
  const headers = { 'Content-Type': 'application/json' }
  const token = getToken()
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  })

  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Request failed')
  return data
}

export const api = {
  // Auth
  login:    (body) => request('POST', '/auth/login', body),
  register: (body) => request('POST', '/auth/register', body),
  me:       ()     => request('GET',  '/auth/me'),

  // Customer
  scores:          () => request('GET', '/risk/scores'),
  alerts:          () => request('GET', '/risk/alerts'),
  recommendations: () => request('GET', '/risk/recommendations'),
  trend:           () => request('GET', '/risk/trend'),

  // Insurer
  regions:        () => request('GET', '/insurer/regions'),
  claimsForecast: () => request('GET', '/insurer/claims-forecast'),
  underwriting:   () => request('GET', '/insurer/underwriting'),
  kpi:            () => request('GET', '/insurer/kpi'),

  // Claude AI inference
  aiRiskScore: () => request('GET', '/claude/risk-score'),
}
