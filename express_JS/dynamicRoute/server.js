import express from "express";
import usersData from './users.json' with {type:'json'}

const app = express()

const PORT = 3200

app.get('/',(req,res)=>{
  const users = ['abhay','ajay','ankit','nikki']
  let data = `<ul>`
  for(let i = 0; i<users.length;i++){
    data += `<li><a href='/user/${users[i]}'>${users[i]}</a></li>`
    console.log(users[i])
  }
  data+=`</ul>`
  res.send(data)
})

app.get('/user/:name',(req,res)=>{
  res.send(`this is ${req.params.name} profile page`)
})

app.get('/userData',(req,res)=>{
  console.log(usersData)
  res.send(usersData)
})

app.get('/users/:id',(req,res)=>{
  const id = req.params.id
  console.log(id)
  let filteredData = usersData.filter((user)=>user.id==id)
  res.send(filteredData)
})

app.get('/username/:name',(req,res)=>{
  const name = req.params.name
  console.log(name)
  let filteredData = usersData.filter((user)=>user.name.toLowerCase()==name.toLowerCase())
  res.send(filteredData)
})

app.listen(PORT)