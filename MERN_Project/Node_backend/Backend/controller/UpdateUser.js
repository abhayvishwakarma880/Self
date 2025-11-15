const client = require('../dbConfig/mongoClient')
const { ObjectId } = require('mongodb')

async function UpadateUser(res, data) {
  await client.connect();
  const db = client.db('SelfStudy')
  const users = db.collection('users')
  const id =new ObjectId(data._id)
  delete data._id;
  const UpdatedUser = await users.updateOne({ _id: id }, { $set: data })
  res.writeHead(200, { "Content-Type": "text/json" })
  res.end(JSON.stringify({ success: true, message: "user updated" }))
  console.log(UpdatedUser)
}

module.exports = UpadateUser