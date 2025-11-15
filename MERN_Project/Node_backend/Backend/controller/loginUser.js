const client = require('../dbConfig/mongoClient')

async function loginUser(res, data) {
  await client.connect();
  const db = client.db("FullStack");
  const Admin = db.collection("Admin");
  // const allUsers = await Admin.find().toArray();
  const allUsers = await Admin.findOne({ name: data.name });
  if (!allUsers) {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ success: false, message: "Admin not found" }));
  }
  // else {
  //   if (data.password === allUsers.password) {
  //     res.writeHead(200, { "Content-Type": "application/json" });
  //     res.end(JSON.stringify({ success: true, message: "Login Success" }));
  //   }
  // }
  if (allUsers.password !== data.password) {
    res.writeHead(401, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ success: false, message: "Wrong password" }));
  }
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ success: true, message: "Login Success" }));
}

module.exports = loginUser;