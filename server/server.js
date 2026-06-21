require('dotenv').config()
const express = require('express')
const cors    = require('cors')

const app  = express()
const PORT = process.env.PORT || 3001

app.use(cors({ origin: ['http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost:5174', 'http://127.0.0.1:5174'] }))
app.use(express.json())

app.use('/api/auth',    require('./routes/auth'))
app.use('/api/risk',    require('./routes/risk'))
app.use('/api/insurer', require('./routes/insurer'))
app.use('/api/claude',  require('./routes/claude_risk'))

app.get('/api/health', (_, res) => res.json({ status: 'ok', ts: Date.now() }))

app.listen(PORT, () => {
  console.log(`\n  RiskVerse API running on http://localhost:${PORT}`)
  console.log('  Demo accounts:')
  console.log('    customer@demo.com / demo123  (role: customer, city: Kanpur)')
  console.log('    insurer@demo.com  / demo123  (role: insurer)\n')
})
