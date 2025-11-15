import express from 'express'

const app = express()
// agr developer koi error aa jata hai to usko handle krne ke liye iska use kr lete hai
app.get('/', (req,res)=>{
  res.send2('Home page')
})

app.get('/users', (req,res,next)=>{
  const error = new Error('')
  error.status=404
  next(error)
})

app.get('/error', (req,res)=>{
  res.send('error page')
})

// function errorHandling(error,req,res,next){
//   res.status(error.status || 500).send("Try after some time")
// }
// app.use(errorHandling)

app.use((error,req,res,next) =>{
  res.status(error.status || 500).send("Try after some time")
})

app.listen(3200)