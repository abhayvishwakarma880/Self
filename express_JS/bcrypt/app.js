import express from "express";
import bcrypt from 'bcrypt'

const app = express()
// $2b$10$1GLdKOUz.uwxRUSBbc31FunTEboZT12SrnV9WmFoHtPvfUiraoKV
app.get('/', (req, res) => {
  // encrypt password
  // bcrypt.genSalt(10, function (err, salt) {
  //   bcrypt.hash("abhay@234", salt, function (err, hash) {
  //     console.log(hash)
  //   });
  // });

  // decrypt password
  bcrypt.compare('abhay@234', '$2b$10$1GLdKOUz.uwxRUSBbc31FunTEboZT12SrnV9WmFoHtPvfUiraoKV.', function (err, result) {
    // result == false
    console.log(result)
  });
})

app.listen(3200)