import express, { json } from "express";

const app = express();
const port = 3000;

let users = [
  {id:1, name:"abhay", email:"abhay@gmail.com"},
  {id:2, name:"ajay", email:"ajay@gmail.com"},
]
// MiddleWare - Json body ko parse krta hai
app.use(express.json())

app.get('/',(req,res) => {
  res.send('hellow')
})

// GET Method
app.get('/users', (req,res)=>{
  res.json(users);
})

// POST method
app.post('/send',(req,res)=>{
  const newUser = req.body;
  users.push(newUser);
  res.status(201).json({message: "new user added successfully", user: newUser})
})

// PUT method
app.put('/update/:id', (req,res)=>{
  const id = parseInt(req.params.id)
  const { name, email } = req.body
  const user = users.find((u)=> u.id === id)
  
  if(!user) return res.status(404).json({message:"user not found!"})
  
  user.name = name
  user.email = email
  res.json({message:"user updated", user})
})

app.delete('/delete/:id', (req,res)=>{
  const id = parseInt(req.params.id);
  users = users.filter((u)=> u.id !== id)
  res.json({message:"user deleted!"})
})


app.listen(port, ()=>{console.log(`Server Is running on http://localhost:${port}`)})