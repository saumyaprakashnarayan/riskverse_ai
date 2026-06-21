const router = require('express').Router()
const authMW = require('../middleware/auth')

// City-specific risk scores (keyed by city name)
const CITY_RISK = {
  Kanpur:  { flood: 82, heat: 45, disease: 55, accident: 48, aqi: 62, overall: 62 },
  Delhi:   { flood: 28, heat: 87, disease: 60, accident: 72, aqi: 88, overall: 71 },
  Mumbai:  { flood: 65, heat: 52, disease: 78, accident: 55, aqi: 55, overall: 65 },
  Chennai: { flood: 55, heat: 75, disease: 45, accident: 40, aqi: 48, overall: 55 },
  Kolkata: { flood: 72, heat: 60, disease: 82, accident: 38, aqi: 70, overall: 68 },
  Jaipur:  { flood: 22, heat: 91, disease: 35, accident: 42, aqi: 55, overall: 62 },
  Patna:   { flood: 78, heat: 55, disease: 65, accident: 35, aqi: 65, overall: 66 },
  Surat:   { flood: 45, heat: 62, disease: 40, accident: 50, aqi: 45, overall: 52 },
}

const CITY_ALERTS = {
  Kanpur: [
    { title: 'Flood Warning – Next 7 Days', message: 'Your area has experienced 3 flood incidents in the last 2 years. Heavy rainfall (120mm+) is forecast for next week. Consider reviewing your flood protection coverage immediately.', severity: 'critical', time: '2 hours ago', tag: 'FLOOD' },
    { title: 'Heatwave Advisory', message: 'Temperature expected to reach 44°C over the next 5 days. Health risk elevated for elderly and children. Ensure adequate health coverage is in place.', severity: 'high', time: '5 hours ago', tag: 'HEAT' },
    { title: 'Air Quality Deterioration', message: 'AQI has crossed 180 (Unhealthy) in your zone over the past 3 days. Respiratory risk elevated. Consider reviewing health insurance with chronic illness cover.', severity: 'medium', time: '1 day ago', tag: 'AIR' },
    { title: 'Disease Surveillance Update', message: 'Vector-borne disease indicators elevated in your district. No outbreak declared yet, but precautionary health review recommended.', severity: 'medium', time: '2 days ago', tag: 'HEALTH' },
  ],
  Delhi: [
    { title: 'Extreme Heatwave Alert', message: 'Delhi is under a RED heatwave alert. Maximum temperature forecast at 46°C for the next 3 days. Critical risk for outdoor workers. Review your health and accident coverage.', severity: 'critical', time: '1 hour ago', tag: 'HEAT' },
    { title: 'Severe Air Quality Emergency', message: 'AQI has reached 380 (Hazardous) in multiple Delhi districts. Prolonged exposure risk is very high. Respiratory health claims are expected to rise significantly.', severity: 'critical', time: '3 hours ago', tag: 'AIR' },
    { title: 'High Accident Risk Zone', message: 'NH-48 and Ring Road segments have shown 40% above-average accident frequency this month. Review personal accident coverage for commuters.', severity: 'high', time: '6 hours ago', tag: 'ACCIDENT' },
  ],
  Mumbai: [
    { title: 'Disease Outbreak Alert', message: 'Leptospirosis cases have risen 3x in the last 2 weeks in Dharavi and Kurla wards following recent flooding. Vector-borne disease risk is HIGH for coastal zones.', severity: 'critical', time: '30 mins ago', tag: 'HEALTH' },
    { title: 'Coastal Flood Warning', message: 'Tidal surge combined with heavy rainfall forecast for next 72 hours. Coastal properties in Bandra, Worli, and Lower Parel face elevated flood risk.', severity: 'high', time: '4 hours ago', tag: 'FLOOD' },
  ],
  Chennai: [
    { title: 'Cyclone Preparedness Advisory', message: 'Bay of Bengal depression is likely to intensify into a cyclone within 48 hours. Chennai coastal areas advised to review property and life insurance coverage.', severity: 'high', time: '2 hours ago', tag: 'FLOOD' },
    { title: 'Heatwave Warning', message: 'IMD has issued a yellow alert for heatwave conditions. Max temperature expected 41°C. Health risk moderate to high for outdoor workers.', severity: 'high', time: '5 hours ago', tag: 'HEAT' },
  ],
  Kolkata: [
    { title: 'Disease Outbreak – High Alert', message: 'Dengue fever cases have spiked 5x in the last 3 weeks in Howrah and Kolkata districts. Disease risk is CRITICAL. Ensure health coverage is active.', severity: 'critical', time: '1 hour ago', tag: 'HEALTH' },
    { title: 'Flood Risk Elevated', message: 'Ganges tributaries are running at 85% capacity. Risk of embankment overflow in North 24 Parganas and Murshidabad corridors is HIGH.', severity: 'high', time: '3 hours ago', tag: 'FLOOD' },
  ],
  Jaipur: [
    { title: 'Extreme Heatwave – Red Alert', message: 'Jaipur is experiencing a prolonged heatwave with temperatures exceeding 46°C. Red alert in effect. Critical health risk for the elderly, children, and outdoor workers.', severity: 'critical', time: '45 mins ago', tag: 'HEAT' },
    { title: 'Dust Storm Warning', message: 'Andhi (dust storm) conditions forecast. Visibility < 200m expected in evening hours. Elevated accident risk on all major roads.', severity: 'high', time: '2 hours ago', tag: 'AIR' },
  ],
  Patna: [
    { title: 'Flood Imminent – Evacuate Low-Lying Areas', message: 'Ganga water level at Gandhi Ghat has crossed danger mark by 2.3m. Flood-prone colonies along the riverbank face CRITICAL imminent flood risk.', severity: 'critical', time: '20 mins ago', tag: 'FLOOD' },
    { title: 'Disease Risk Post-Flood', message: 'Post-monsoon disease surveillance shows elevated risk of cholera and waterborne diseases in flood-affected areas. Health insurance review strongly recommended.', severity: 'high', time: '2 hours ago', tag: 'HEALTH' },
  ],
  Surat: [
    { title: 'Flood Risk – Tapi River', message: 'Ukai dam water release has elevated flood risk along the Tapi riverbank. Low-lying areas of Surat are at MEDIUM-HIGH risk for the next 5 days.', severity: 'high', time: '3 hours ago', tag: 'FLOOD' },
    { title: 'Air Quality Advisory', message: 'Industrial zone AQI elevated at 155 (Unhealthy for Sensitive Groups). Workers in industrial areas should review occupational health coverage.', severity: 'medium', time: '1 day ago', tag: 'AIR' },
  ],
}

const CITY_RECOMMENDATIONS = {
  Kanpur: [
    { title: 'Home Flood Protection Plan', desc: 'High flood risk detected in your area. Comprehensive flood cover with home restoration starting at ₹2,400/yr.', risk: 'Flood Risk: 82/100', match: '98% Match', color: 'cyan', urgent: true },
    { title: 'Critical Illness Cover', desc: 'Elevated disease outbreak signals nearby. Health protection for you and your family.', risk: 'Disease Risk: 55/100', match: '91% Match', color: 'purple', urgent: false },
    { title: 'Personal Accident Policy', desc: 'Above-average accident hotspot density in your commute zone.', risk: 'Accident Risk: 48/100', match: '85% Match', color: 'orange', urgent: false },
  ],
  Delhi: [
    { title: 'Heat Stroke & Critical Illness', desc: 'Extreme heatwave risk in Delhi. Health cover with heat-related emergency care.', risk: 'Heat Risk: 87/100', match: '97% Match', color: 'orange', urgent: true },
    { title: 'Personal Accident – Commuter', desc: 'High accident hotspot density on Delhi roads. PA policy for daily commuters.', risk: 'Accident Risk: 72/100', match: '94% Match', color: 'cyan', urgent: true },
    { title: 'Respiratory Health Rider', desc: 'Severe AQI levels elevate chronic disease risk. Add respiratory rider to existing health policy.', risk: 'AQI: 88/100', match: '89% Match', color: 'purple', urgent: false },
  ],
  Mumbai: [
    { title: 'Coastal Property Insurance', desc: 'High flood and cyclone exposure for coastal zones. Property cover with storm surge protection.', risk: 'Flood Risk: 65/100', match: '96% Match', color: 'cyan', urgent: true },
    { title: 'Infectious Disease Cover', desc: 'Disease outbreak risk is critical. Health cover including epidemic-related hospitalisation.', risk: 'Disease Risk: 78/100', match: '93% Match', color: 'purple', urgent: true },
    { title: 'Business Interruption Cover', desc: 'High flood + disease risk threatens business continuity. SME business interruption insurance recommended.', risk: 'Overall: 65/100', match: '87% Match', color: 'orange', urgent: false },
  ],
  Chennai: [
    { title: 'Cyclone & Flood Property Cover', desc: 'Coastal cyclone exposure is HIGH. Property insurance with cyclone and storm surge cover essential.', risk: 'Flood Risk: 55/100', match: '95% Match', color: 'cyan', urgent: true },
    { title: 'Heat & Critical Illness Plan', desc: 'Extended heatwave conditions elevate health risk. Comprehensive critical illness cover recommended.', risk: 'Heat Risk: 75/100', match: '88% Match', color: 'orange', urgent: false },
  ],
  Kolkata: [
    { title: 'Vector-Borne Disease Cover', desc: 'Critical dengue and disease outbreak risk. Health cover with vector-borne disease hospitalization benefit.', risk: 'Disease Risk: 82/100', match: '99% Match', color: 'purple', urgent: true },
    { title: 'Flood Property Insurance', desc: 'High flood risk along river corridors. Home and property flood protection recommended.', risk: 'Flood Risk: 72/100', match: '93% Match', color: 'cyan', urgent: true },
  ],
  Jaipur: [
    { title: 'Heat Emergency Health Plan', desc: 'Extreme heatwave conditions. Emergency health cover with heat-related hospitalisation benefit at ₹1,800/yr.', risk: 'Heat Risk: 91/100', match: '99% Match', color: 'orange', urgent: true },
    { title: 'Personal Accident – Outdoor Workers', desc: 'Dust storm and road visibility risk elevates accident probability for outdoor workers.', risk: 'Accident Risk: 42/100', match: '86% Match', color: 'cyan', urgent: false },
  ],
  Patna: [
    { title: 'Flood Protection – URGENT', desc: 'CRITICAL flood risk. Ganga overflow imminent. Immediate review of home and property flood cover required.', risk: 'Flood Risk: 78/100', match: '99% Match', color: 'cyan', urgent: true },
    { title: 'Post-Flood Disease Cover', desc: 'Waterborne disease risk extremely elevated post-flood. Health insurance with epidemic cover essential.', risk: 'Disease Risk: 65/100', match: '94% Match', color: 'purple', urgent: true },
  ],
  Surat: [
    { title: 'River Flood Property Cover', desc: 'Tapi river flood risk is elevated. Property insurance with flood and water damage cover recommended.', risk: 'Flood Risk: 45/100', match: '91% Match', color: 'cyan', urgent: false },
    { title: 'Occupational Health Cover', desc: 'Industrial AQI elevated. Occupational health cover for workers in industrial zones.', risk: 'AQI: 45/100', match: '82% Match', color: 'purple', urgent: false },
  ],
}

const RISK_TREND = [
  { month: 'Jan', flood: 30, heat: 20, disease: 35 },
  { month: 'Feb', flood: 28, heat: 22, disease: 40 },
  { month: 'Mar', flood: 40, heat: 35, disease: 38 },
  { month: 'Apr', flood: 55, heat: 52, disease: 42 },
  { month: 'May', flood: 60, heat: 71, disease: 50 },
  { month: 'Jun', flood: 82, heat: 65, disease: 55 },
  { month: 'Jul', flood: 88, heat: 58, disease: 63 },
]

// GET /api/risk/scores  — city-specific risk scores
router.get('/scores', authMW, (req, res) => {
  if (req.user.role !== 'customer') {
    return res.status(403).json({ error: 'Customer access only' })
  }
  const city   = req.user.city || 'Kanpur'
  const scores = CITY_RISK[city] || CITY_RISK.Kanpur
  res.json({ city, scores, updatedAt: new Date().toISOString() })
})

// GET /api/risk/alerts
router.get('/alerts', authMW, (req, res) => {
  if (req.user.role !== 'customer') {
    return res.status(403).json({ error: 'Customer access only' })
  }
  const city   = req.user.city || 'Kanpur'
  const alerts = CITY_ALERTS[city] || CITY_ALERTS.Kanpur
  res.json({ city, alerts })
})

// GET /api/risk/recommendations
router.get('/recommendations', authMW, (req, res) => {
  if (req.user.role !== 'customer') {
    return res.status(403).json({ error: 'Customer access only' })
  }
  const city = req.user.city || 'Kanpur'
  const recs  = CITY_RECOMMENDATIONS[city] || CITY_RECOMMENDATIONS.Kanpur
  res.json({ city, recommendations: recs })
})

// GET /api/risk/trend
router.get('/trend', authMW, (req, res) => {
  res.json({ trend: RISK_TREND })
})

module.exports = router
