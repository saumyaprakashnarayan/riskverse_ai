const router = require('express').Router()
const authMW = require('../middleware/auth')

const REGIONS = [
  { city: 'Kanpur',  state: 'UP',          flood: 82, heat: 45, disease: 55, accident: 48, overall: 'CRITICAL', change: +12 },
  { city: 'Delhi',   state: 'Delhi',        flood: 32, heat: 88, disease: 62, accident: 78, overall: 'HIGH',     change: +8  },
  { city: 'Mumbai',  state: 'Maharashtra',  flood: 80, heat: 30, disease: 82, accident: 58, overall: 'CRITICAL', change: +22 },
  { city: 'Chennai', state: 'Tamil Nadu',   flood: 50, heat: 62, disease: 48, accident: 40, overall: 'HIGH',     change: -5  },
  { city: 'Kolkata', state: 'WB',           flood: 80, heat: 38, disease: 85, accident: 40, overall: 'CRITICAL', change: +13 },
  { city: 'Jaipur',  state: 'Rajasthan',    flood: 25, heat: 93, disease: 37, accident: 50, overall: 'HIGH',     change: +9  },
  { city: 'Patna',   state: 'Bihar',        flood: 76, heat: 48, disease: 69, accident: 36, overall: 'CRITICAL', change: +16 },
  { city: 'Surat',   state: 'Gujarat',      flood: 50, heat: 56, disease: 42, accident: 50, overall: 'MEDIUM',   change: +4  },
]

const CLAIMS_DATA = [
  { month: 'Jan', actual: 420,  forecast: 440  },
  { month: 'Feb', actual: 390,  forecast: 400  },
  { month: 'Mar', actual: 510,  forecast: 490  },
  { month: 'Apr', actual: 560,  forecast: 570  },
  { month: 'May', actual: 620,  forecast: 640  },
  { month: 'Jun', actual: 780,  forecast: 800  },
  { month: 'Jul', actual: null, forecast: 1020 },
  { month: 'Aug', actual: null, forecast: 1150 },
]

const REGIONAL_CLAIMS = [
  { city: 'Kanpur', claims: 285, yoy: 25 },
  { city: 'Delhi',  claims: 420, yoy: 8  },
  { city: 'Mumbai', claims: 510, yoy: 31 },
  { city: 'Kolkata',claims: 340, yoy: 19 },
  { city: 'Patna',  claims: 195, yoy: 22 },
  { city: 'Chennai',claims: 260, yoy: -4 },
]

const UNDERWRITING = [
  { region: 'Kanpur & Varanasi Belt',  finding: 'Extreme flood exposure with monsoon amplification',                             action: 'Consider enhanced flood sublimits and mandatory elevation surveys. Increase reserves by 20–30%.', severity: 'critical', tag: 'FLOOD'  },
  { region: 'Kolkata Metro',           finding: 'Disease outbreak risk elevated due to monsoon drainage issues',                 action: 'Tighten underwriting criteria for group health policies. Flag for re-rating cycle.',              severity: 'critical', tag: 'HEALTH' },
  { region: 'Delhi NCR',               finding: 'Heatwave intensity trending upward +7°C above 10yr avg',                       action: 'Increase health policy premiums for outdoor worker segments. Revise heat-related exclusion language.', severity: 'high', tag: 'HEAT' },
  { region: 'Mumbai Coastal Zones',    finding: 'Above-normal cyclone probability for upcoming quarter',                        action: 'Review property policies in Zone A areas. Consider reinsurance for coastal cluster.',             severity: 'high', tag: 'WIND'  },
]

const KPI = {
  highRiskZones:     24,
  forecastedClaims:  '₹4.2Cr',
  underwritingAlerts:12,
  forecastAccuracy:  '94%',
  claimsDelta:       '+25%',
  reserveRec:        '₹6.8Cr',
}

function insurerOnly(req, res, next) {
  if (req.user.role !== 'insurer') {
    return res.status(403).json({ error: 'Insurer access only' })
  }
  next()
}

router.get('/regions',          authMW, insurerOnly, (req, res) => res.json({ regions: REGIONS }))
router.get('/claims-forecast',  authMW, insurerOnly, (req, res) => res.json({ timeSeries: CLAIMS_DATA, regional: REGIONAL_CLAIMS }))
router.get('/underwriting',     authMW, insurerOnly, (req, res) => res.json({ alerts: UNDERWRITING }))
router.get('/kpi',              authMW, insurerOnly, (req, res) => res.json(KPI))

module.exports = router
