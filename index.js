const http = require("http");
const WebSocket = require("ws");

// Railway يعطي PORT بشكل تلقائي
const PORT = process.env.PORT || 3000;

// إنشاء HTTP سيرفر
const server = http.createServer();

// WebSocket سيرفر مرتبط بـ HTTP
const wss = new WebSocket.Server({ noServer: true });

wss.on("connection", ws => {
  console.log("Client connected");

  ws.on("message", message => {
    console.log("Received:", message);
    ws.send(`Echo: ${message}`);
  });

  ws.send("Welcome to Railway WS!");
});

// التعامل مع ترقية الاتصال من HTTP إلى WebSocket
server.on("upgrade", (req, socket, head) => {
  wss.handleUpgrade(req, socket, head, ws => {
    wss.emit("connection", ws, req);
  });
});

// تشغيل السيرفر
server.listen(PORT, () => {
  console.log(`WebSocket server is running on PORT ${PORT}`);
});