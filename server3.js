const http = require("http");
const url = require("url");

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Content-Type", "application/json");

  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const query = parsedUrl.query;

  if (pathname === "/search") {
    res.writeHead(200);
    res.end(
      JSON.stringify({
        searchTerm: query.q,
        page: query.page || 1,
      }),
    );
  } else {
    res.writeHead(200);
    res.end(JSON.stringify({ message: "Essaie /search?q=nodejs&page=1" }));
  }
});

server.listen(3000, () => {
  console.log("Serveur sur http://localhost:3000");
});
