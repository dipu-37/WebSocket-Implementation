import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 3030 });

// for all users
const sockets = [];

wss.on("connection", function connection(ws) {
  // all user push in sockets
  sockets.push(ws);
  console.log("New user is connected");
  ws.on("error", console.error);

  // client message capture/catch
  ws.on("message", (data) => {
    const msg = data.toString();

    //ws.send("i am server message");

    // for all user sent message
    sockets.forEach((socket) => {
      if (socket != ws) {
        // socket.send("all user receive server message?");
        socket.send(msg);
      }
    });
    // console.log(msg);
  });

  ws.on("close", () => {
    console.log("User is disconnected");
  });
});
