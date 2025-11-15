

const http = require('http')
const PORT = 5000
const nodeMailer = require('nodemailer')

const emaill = []
console.log(emaill)

const server = http.createServer((req, res) => {
  if (req.url === '/send') {
    let sender = nodeMailer.createTransport({
      service: "gmail",
      auth: {
        user: "av96514290@gmail.com",
        pass: "oiszdqinhrqxrnzd"
      }
    })



    const mailContent = {
      from: "av96514290@gmail.com",
      to: "poyap760@gmail.com",
      subject: "This is mail from NodwMailer",
      // text: "Thik hai beta , aur btao"
      html: `
        <html>
          <head>
            <title> This is html page
            </title>
          </head>
          <body>
            <div style="height:150px; width:70%;margin:10px auto; box-shadow:0 3px 10px 2px rgba(0,0,0, 0.8)">
            <h1 style="font-weight:bold; color:red;">Abki bar BJP sarkar
            </h1>
            </div>
          </body>
        </html>
      `
    }
    sender.sendMail(mailContent, (err, info) => {
      if (err) {
        res.writeHead(500, { "content-type": "text/plain" })
        res.end("error send mail")
      }
      else {
        res.writeHead(200, { "content-type": "text/plain" })
        res.end('mail send ho gya bhai !' + info.response)
      }
    })

  }
  else if (req.url === '/sendmail' && req.method === 'POST') {
    let body = [];
    req.on("data", (chunk) => body.push(chunk));
    req.on("end", () => {
      const rawData = Buffer.concat(body).toString();
      const finalData = JSON.parse(rawData);
      console.log(finalData)
      emaill.push(finalData)
      res.writeHead(200, { "content-type": "text/html" });
      res.end("<h3>data sent successfully! ");
    })
  }
  else {
    res.end('hellow')
  }
})

server.listen(PORT, () => console.log(`server is running on http://localhost:${PORT}`))

// oisz dqin hrqx rnzd