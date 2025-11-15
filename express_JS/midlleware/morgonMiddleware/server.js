import express from 'express'
import morgan from 'morgan'

// morgan middleware HTTP request ko logging krta hai like as - GET /users 304 0.651 ms - -

const app = express()
app.use(morgan('dev'))
app.get('/', (req,res)=>{
  res.send('Home page')
})

app.get('/users', (req,res)=>{
  res.send('user page')
})

app.get('/wait', (req,res)=>{
  setTimeout(()=>{
    res.send('result after 1 second')
  },1000)
})

app.listen(3200)