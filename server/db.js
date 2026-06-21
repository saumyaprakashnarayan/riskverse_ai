const fs   = require('fs')
const path = require('path')

const DB_FILE = path.join(__dirname, 'data.json')

const SEED = {
  users: [
    {
      id: '1',
      name: 'Ayush Gupta',
      email: 'customer@demo.com',
      password: '$2a$10$NBB15wdqzp0qbjigq9xlVuy9r55PoNOMSn/hqlKbP63cfP3OuY0Lq', // demo123
      role: 'customer',
      city: 'Kanpur',
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      name: 'Reliance General Insurance',
      email: 'insurer@demo.com',
      password: '$2a$10$NBB15wdqzp0qbjigq9xlVuy9r55PoNOMSn/hqlKbP63cfP3OuY0Lq', // demo123
      role: 'insurer',
      company: 'Reliance General Insurance',
      contactPerson: 'Rahul Sharma',
      createdAt: new Date().toISOString(),
    },
  ],
}

function read() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(SEED, null, 2))
      return JSON.parse(JSON.stringify(SEED))
    }
    return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'))
  } catch {
    return JSON.parse(JSON.stringify(SEED))
  }
}

function write(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2))
}

const db = {
  users: {
    findByEmail: (email) => read().users.find(u => u.email === email),
    findById:    (id)    => read().users.find(u => u.id === id),
    create: (user) => {
      const data = read()
      data.users.push(user)
      write(data)
      return user
    },
    count: () => read().users.length,
  },
}

module.exports = db
