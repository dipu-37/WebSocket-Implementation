
import express from "express"
import http from "http";
const app = express()
const expressHTTPServer = http.createServer(app);


import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ server: expressHTTPServer });


app.get('/', (req, res) => {
  res.send('Hello World!')
})

// for all users
// const sockets = [];

wss.on("connection", function connection(ws) {
  // all user push in sockets
  //   sockets.push(ws);
  console.log("New user is connected");
  ws.on("error", console.error);

  // client message capture/catch
  ws.on("message", (data) => {
    const msg = data.toString();

    //ws.send("i am server message");

    //for all user sent message
    // sockets.forEach((socket) => {
    //   if (socket != ws) {
    //     // socket.send("all user receive server message?");
    //     socket.send(msg);
    //   }});
    // console.log(msg);

    wss.clients.forEach((client) => {
      if (client != ws) {
        client.send(msg);
      }
    });
  });

  ws.on("close", () => {
    console.log("User is disconnected");
  });
});


expressHTTPServer.listen(3030, () => {
  console.log(`Example app listening on port ${3030}`)
})

// http://localhost:3030
// ws://localhost:3030