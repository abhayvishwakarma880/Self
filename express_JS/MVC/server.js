import express from "express";

const app = express()

app.set('view engin', 'ejs')
app.get('/users', (req,res)=>{
  res.render('user.ejs',{name:"abhay"})
})

app.listen(3200);