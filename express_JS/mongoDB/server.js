import express from "express";
import { MongoClient } from "mongodb";

const app = express()

const dbName = "expressDB";
const url = "mongodb://localhost:27017/";

const client = new MongoClient(url)

app.set('view engine', 'ejs')
app.get('/', async (req, res) => {
  await client.connect()
  const db = client.db(dbName)
  const collection = db.collection('expressCollection')

  const result = await collection.find().toArray()
  console.log(result)
  res.render('student',{result})
})

app.listen(3200)