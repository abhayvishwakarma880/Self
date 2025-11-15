import express from "express";

const app = express()

function checkAgeRouteMiddleware(req,res,next){
  if(!req.query.age || req.query.age < 18){
    res.send('You are not allowed to used this website')
  }
  else{
    next()
  }
}



app.get('/', (req,res)=>{
  res.send('home page')
})

app.get('/login', (req,res)=>{
  res.send('Login page')
})

app.get('/users',checkAgeRouteMiddleware, (req,res)=>{
  res.send('user page')
})

app.get('/product',checkAgeRouteMiddleware, (req,res)=>{
  res.send('product page')
})

app.listen(3200)