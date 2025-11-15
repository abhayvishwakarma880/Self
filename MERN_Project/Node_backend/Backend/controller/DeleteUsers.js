const client = require('../dbConfig/mongoClient')

const { ObjectId } = require('mongodb')

async function deleteUser(res, data) {
  await client.connect();
  const db = client.db('SelfStudy')
  const users = db.collection('users')
  const id = new ObjectId(data._id)
  const deleteUser = await users.deleteOne({_id:id})
  res.writeHead(200, { "Content-Type": "text/json" })
  res.end(JSON.stringify({ success: true, message: "user Deleted" }))
}

module.exports = deleteUser