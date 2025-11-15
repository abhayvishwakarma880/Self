import express from "express";
import path from 'path'

const app = express()

app.use(express.urlencoded({extended:false}))
app.use(express.static('public'))
const absPath = path.resolve('view')
app.get('/', (req,res)=>{
  res.sendFile(absPath+'/Home.html')
})

app.get('/login', (req,res)=>{
  res.send(`
      <form action='/submit' method='post'>
        <input type='text' name='email' placeholder='Enter email' /> <br /> <br />
        <input type='text' name='password' placeholder='Enter password' /> <br /> <br />
        <button>login</button>
      </form>
    `)
})


app.post('/submit', (req,res)=>{
  console.log('user login data : ', req.body)
  res.send('signup page')
})

app.get('/user', (req,res)=>{
  res.send('user page')
})

app.listen(3200)