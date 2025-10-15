const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const app = express()
const port = process.env.PORT || 4000

app.use(cors())
app.use(bodyParser.json())

// Simple in-memory user for demo
const users = [
  { id: 1, email: 'user@example.com', password: 'password123', name: 'Demo User' }
]

app.post('/api/login', (req, res) => {
  const { email, password } = req.body
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' })
  }

  const user = users.find(u => u.email === email)
  if (!user) {
    return res.status(401).json({ message: 'Invalid email or password' })
  }

  if (user.password !== password) {
    return res.status(401).json({ message: 'Invalid email or password' })
  }

  // In a real app return a JWT. For demo, return a simple token plus user info
  const token = 'demo-token-' + Date.now()
  return res.json({ token, user: { id: user.id, email: user.email, name: user.name } })
})

app.listen(port, () => {
  console.log(`Mock API server running on http://localhost:${port}`)
})
