import express from 'express'
import sqlite3 from 'sqlite3'
import { open } from 'sqlite'
import cors from 'cors'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const app = express()
app.use(express.json())
app.use(cors())

// ==========================
// CONFIG
// ==========================
const SECRET = 'super_secret_key' // move to .env later

// ==========================
// DATABASE
// ==========================
const db = await open({
  filename: './database.sqlite',
  driver: sqlite3.Database
})

// Create tables
await db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT
  );

  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    title TEXT,
    completed INTEGER DEFAULT 0,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );
`)

// ==========================
// AUTH MIDDLEWARE
// ==========================
function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization

  if (!authHeader) {
    return res.status(401).json({ message: 'No token provided' })
  }

  const token = authHeader.split(' ')[1]

  jwt.verify(token, SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid token' })
    }
    req.userId = decoded.userId
    next()
  })
}


app.post('/api/signup', async (req, res) => {
  const { username, password } = req.body

  if (!username || !password) {
    return res.status(400).json({ message: 'Missing fields' })
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  try {
    await db.run(
      'INSERT INTO users (username, password) VALUES (?, ?)',
      username,
      hashedPassword
    )
    res.json({ success: true, message: 'User registered' })
  } catch (err) {
    res.status(409).json({ message: 'User already exists' })
  }
})


app.post('/api/login', async (req, res) => {
  const { username, password } = req.body

  const user = await db.get(
    'SELECT * FROM users WHERE username = ?',
    username
  )

  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' })
  }

  const isMatch = await bcrypt.compare(password, user.password)

  if (!isMatch) {
    return res.status(401).json({ message: 'Invalid credentials' })
  }

  const token = jwt.sign(
    { userId: user.id },
    SECRET,
    { expiresIn: '1h' }
  )

  res.json({ token })
})

// ==========================
// DASHBOARD (GET TASKS)
// ==========================
app.get('/api/dashboard', authMiddleware, async (req, res) => {
  const tasks = await db.all(
    'SELECT * FROM tasks WHERE user_id = ?',
    req.userId
  )
  res.json(tasks)
})

// ==========================
// ADD TASK
// ==========================
app.post('/api/tasks', authMiddleware, async (req, res) => {
  const { title } = req.body

  if (!title) {
    return res.status(400).json({ message: 'Task title required' })
  }

  await db.run(
    'INSERT INTO tasks (user_id, title) VALUES (?, ?)',
    req.userId,
    title
  )

  res.json({ success: true })
})



app.put('/api/tasks/:id', authMiddleware, async (req, res) => {
  const { id } = req.params

  await db.run(
    'UPDATE tasks SET completed = NOT completed WHERE id = ? AND user_id = ?',
    id,
    req.userId
  )

  res.json({ success: true })
})

app.delete('/api/tasks/:id', authMiddleware, async (req, res) => {
  const { id } = req.params

  await db.run(
    'DELETE FROM tasks WHERE id = ? AND user_id = ?',
    id,
    req.userId
  )

  res.json({ success: true })
})


app.listen(8008, () => {
  console.log('Server running on http://localhost:8008')
})
