const client = require('../dbConfig/mongoClient')

const insertUsers = async (data) => {
  await client.connect();
  const db = client.db('SelfStudy')
  const users = db.collection('users')
  await users.insertOne(data)
}

module.exports = insertUsers;