// const client = require('./dbConfig/mongoClient')
const http = require('http')
const insertUsers = require('./controller/insertUsers')
const showUsers = require('./controller/showUsers.js');
const UpadateUser = require('./controller/UpdateUser.js');
const deleteUser = require('./controller/DeleteUsers.js');

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Origin", "*");

  if (req.method === "OPTIONS") {
    res.writeHead(200);
    res.end();
    return;
  }


  if (req.url === '/send' && req.method === 'POST') {
    let body = [];
    req.on("data", (chunk) => body.push(chunk));
    req.on("end", () => {
      const rawData = Buffer.concat(body).toString();
      const finalData = JSON.parse(rawData);
      console.log(finalData)
      insertUsers(finalData)
      res.writeHead(200, { "content-type": "text/html" });
      res.end("<h3>data sent successfully! ");
    })
  }

  else if(req.url === '/show' && req.method === 'GET'){
    showUsers(res)
  }

  else if(req.url==='/login' && req.method==='POST'){
   let body=[] 
   req.on("data",(chunk)=>body.push(chunk))
   req.on("end",()=>{
    const rawData=Buffer.concat(body).toString();
    const finalData=JSON.parse(rawData);
    console.log(finalData);
    LoginUser(res,finalData)
   })
  }

  else if(req.url==='/update' && req.method==='PUT'){
   let body=[] 
   req.on("data",(chunk)=>body.push(chunk))
   req.on("end",()=>{
    const rawData=Buffer.concat(body).toString();
    const finalData=JSON.parse(rawData);
    // console.log(finalData);
    UpadateUser(res,finalData)
   })
  }

  else if(req.url==='/delete' && req.method==='DELETE'){
   let body=[] 
   req.on("data",(chunk)=>body.push(chunk))
   req.on("end",()=>{
    const rawData=Buffer.concat(body).toString();
    const finalData=JSON.parse(rawData);
    // console.log(finalData);
    deleteUser(res,finalData)
   })
  }
  

  

})

server.listen(3001)