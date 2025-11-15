import express from 'express'
// import { userLogin, userSignup } from './controller.js'
import router from './route.js'

const app = express()

const PORT = 3000

// Define a simple route

app.get('/', (req,res) => {
  res.send('Hellow Express')
})

app.get('/about', (req,res) => {
  res.send('Hellow about')
})

app.get('/contact', (req,res) => {
  res.send('Hellow Contact')
})


// // dynamic Routing // http://localhost:3000/user/abhay
// app.get('/user/:username', usernameController)

// // Serach ? keyword = express // http://localhost:3000/search?keyword=abhay
// app.get('/search',searchController)

// app.get('/user/login', userLogin)
// app.get('/user/signup', userSignup)

app.use('/user',router)

// HTTP request
app.post('/users', (req,res)=>{
  const { name, email } = req.body
  res.json({
    message: `User ${name} with email ${email} created successfully`
  })
})

app.listen(PORT, ()=>{
  console.log(`server is running on htpp://localhost:${PORT}`)
})
