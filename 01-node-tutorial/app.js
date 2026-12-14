const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.end("welcome to home page");
    return;
  }
  if (req.url === "/about") {
    res.end("welcome to about page");
    return;
  }
  res.end(`
    <h1>OOPS!</h1>
    <p>There was an error</p>
    <a href="/">Back to home</a>
    `);
});

server.listen(8021);
