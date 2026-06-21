const jwt = require('jsonwebtoken')
const db  = require('../db')
const SECRET = process.env.JWT_SECRET || 'riskverse_jwt_secret_2024'

module.exports = function authMiddleware(req, res, next) {
  const header = req.headers.authorization
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized — no token' })
  }

  const token = header.slice(7)
  try {
    const payload = jwt.verify(token, SECRET)
    const user = db.users.findById(payload.id)
    if (!user) return res.status(401).json({ error: 'User not found' })
    const { password: _, ...safeUser } = user
    req.user = safeUser
    next()
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token' })
  }
}
