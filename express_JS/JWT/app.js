import express from "express";
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import cookieParser from 'cookie-parser'

const app = express()
app.use(cookieParser())
app.get('/', (req,res)=>{
  let token = jwt.sign({email: "abhay@gmail.com"}, "secret")
  res.cookie("token", token)
  console.log(token)
  res.send('done')
})

app.get('/read', (req,res)=>{
  let data = jwt.verify(req.cookies.token, "secret")
  console.log(data)
})

app.listen(3200)
