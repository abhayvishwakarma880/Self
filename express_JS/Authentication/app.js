import exprees from 'express'
import cookieParser from 'cookie-parser';
const app = exprees()

app.use(cookieParser())
app.get('/', (req,res)=>{
  res.cookie("name", "abhay");
  res.send('Done')
})

app.get('/read', (req,res)=>{
  console.log(req.cookies)
  res.send('read page')
})

app.listen(3200)

// npm i cookie-parser