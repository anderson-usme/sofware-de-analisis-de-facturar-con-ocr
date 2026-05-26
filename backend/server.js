import express from 'express'
import cors from 'cors'
import sqlite3 from 'sqlite3'

const app = express()
app.use(cors())
app.use(express.json())

const db = new sqlite3.Database('./users.db')

db.run(`
CREATE TABLE IF NOT EXISTS users(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT,
  password TEXT
)
`)

app.post('/register', (req,res)=>{
  const { username, password } = req.body

  db.run(
    'INSERT INTO users(username,password) VALUES(?,?)',
    [username,password],
    function(err){
      if(err){
        return res.status(500).json({message:'Error'})
      }

      res.json({
        success:true,
        message:'Usuario registrado'
      })
    }
  )
})

app.post('/login', (req,res)=>{
  const { username, password } = req.body

  db.get(
    'SELECT * FROM users WHERE username=? AND password=?',
    [username,password],
    (err,row)=>{
      if(row){
        res.json({success:true})
      }else{
        res.json({success:false})
      }
    }
  )
})

app.listen(3001, ()=>{
  console.log('Servidor backend en puerto 3001')
})
