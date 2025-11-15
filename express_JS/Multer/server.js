import express from "express";
import path from 'path'
import multer, { diskStorage } from 'multer'

const app = express()

const storage = multer.diskStorage({
  destination: function (req, file, cd) {
    cd(null, 'upload')
  },
  filename: function (req, file, cd) {
    cd(null, file.originalname)
  },
})
const upload = multer({storage})

app.get('/', (req, res) => {
  const absPath = path.resolve('views')
  res.sendFile(absPath + '/form.html')
})

app.post('/upload', upload.single('myfile'), (req, res) => {
  res.send({
    message: 'file uploaded',
    info: req.file
  })
})
app.listen(3200)