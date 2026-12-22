const http = require("http");
const fs = require("fs");
const path = require("path");

const page = fs.readFileSync(path.join(__dirname, "index.html"));
const PORT = process.env.PORT || 3000;

http.createServer((req, res) => {
  if (req.url === "/ping") return res.end("ok");
  if (req.url === "/song.mp3") {
    const song = path.join(__dirname, "song.mp3");
    if (!fs.existsSync(song)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { "Content-Type": "audio/mpeg" });
    return fs.createReadStream(song).pipe(res);
  }
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(page);
}).listen(PORT, () => console.log("Running on port " + PORT));

// Keep alive: ping our own public URL every 10 minutes (Render sets this variable)
const url = process.env.RENDER_EXTERNAL_URL;
if (url) {
  setInterval(() => {
    fetch(url + "/ping").catch(err => console.log("Ping failed:", err.message));
  }, 10 * 60 * 1000);
}
