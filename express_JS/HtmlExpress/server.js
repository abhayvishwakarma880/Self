import express from "express";
import path from 'path' 

const app = express()

// MiddleWare
// function checkRoute(req,res,next){
//   console.log(req.url)
//   next() // verified
// }
// app.use(checkRoute)

// age check
// function ageCheck(req,res,next){
//   if(!req.query.age || req.query.age < 18 ){
//     res.send('you are not access')
//   }
//   else{
//     next()
//   }
// }
// app.use(ageCheck)

// IP check
function ipCheck(req,res,next){
  const ip = req.socket.remoteAddress
  console.log(ip)
  if(ip.includes('192.168.1.64')){
    res.send('you are blocked')
  }
  else{
    next()
  }
}
app.use(ipCheck)

app.use((req,res,next)=>{
  console.log(`user is access  ${req.url}  page`)
  next()
})

const absPath = path.resolve('view')
const publicPath = path.resolve('public')
app.use((express.static(publicPath)))

const port = 3200;

app.get('/', (req,res)=>{
  res.sendFile(absPath+"/home.html")
})

app.get('/login', (req,res)=>{
  res.sendFile(absPath+"/login.html")
})

app.use((req,res)=>{
  res.status(404).sendFile(absPath+"/404.html")
})

app.listen(port)