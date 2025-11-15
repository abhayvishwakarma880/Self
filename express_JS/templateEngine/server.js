// what is template engine ?
// Create dynamic web pages by merging HTML templates with data from the server

// Top Template engin
// 1. EJS (Embedded JavaScript)
// 2. Pug (Formerly Jade)
// 3. Handlebars

import express from 'express'

const app = express()

app.set('view engine','ejs')
app.get('/', (req,res)=>{
  res.render('home', {name:'Abhay Vishwakarma', role:"MERN Stack Developer"})
})

app.listen(3200)