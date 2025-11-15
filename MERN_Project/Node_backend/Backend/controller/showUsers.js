const client = require('../dbConfig/mongoClient.js')

const showUsers = async (res) => {
  await client.connect()
  const db = client.db("SelfStudy")
  const users = db.collection("users")
  const allUsers = await users.find().toArray()
  res.writeHead(200, { "Content-Type": "text/json" })
  res.end(JSON.stringify(allUsers))
}

module.exports = showUsers