const router  = require('express').Router()
const bcrypt  = require('bcryptjs')
const jwt     = require('jsonwebtoken')
const db      = require('../db')
const authMW  = require('../middleware/auth')

const SECRET = process.env.JWT_SECRET || 'riskverse_jwt_secret_2024'

function makeToken(user) {
  return jwt.sign({ id: user.id, role: user.role }, SECRET, { expiresIn: '7d' })
}

function safeUser(u) {
  const { password: _, ...rest } = u
  return rest
}

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role, city, company, contactPerson } = req.body

    if (!name || !email || !password || !role) {
      return res.status(400).json({ error: 'name, email, password and role are required' })
    }
    if (!['customer', 'insurer'].includes(role)) {
      return res.status(400).json({ error: 'role must be customer or insurer' })
    }
    if (role === 'customer' && !city) {
      return res.status(400).json({ error: 'city is required for customers' })
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' })
    }

    const existing = db.users.findByEmail(email)
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists' })
    }

    const hashed = await bcrypt.hash(password, 10)
    const user = {
      id:          String(db.users.count() + 1 + Date.now()),
      name,
      email,
      password:    hashed,
      role,
      city:        role === 'customer'  ? city          : undefined,
      company:     role === 'insurer'   ? (company || name) : undefined,
      contactPerson: role === 'insurer' ? (contactPerson || name) : undefined,
      createdAt:   new Date().toISOString(),
    }

    db.users.create(user)
    const token = makeToken(user)
    res.status(201).json({ token, user: safeUser(user) })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) {
      return res.status(400).json({ error: 'email and password are required' })
    }

    const user = db.users.findByEmail(email)
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' })
    }

    const match = await bcrypt.compare(password, user.password)
    if (!match) {
      return res.status(401).json({ error: 'Invalid email or password' })
    }

    const token = makeToken(user)
    res.json({ token, user: safeUser(user) })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error' })
  }
})

// GET /api/auth/me
router.get('/me', authMW, (req, res) => {
  res.json({ user: req.user })
})

module.exports = router
