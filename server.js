const http = require("http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/html");

  if (req.url === "/") {
    res.writeHead(200);
    res.end("<h1>Home Page</h1><p>Bienvenue !</p>");
  } else if (req.url === "/about") {
    res.writeHead(200);
    res.end("<h1>About</h1><p>Je suis Sabrina !</p>");
  } else if (req.url === "/api/users") {
    res.setHeader("Content-Type", "application/json");
    res.writeHead(200);
    res.end(
      JSON.stringify([
        { id: 1, name: "Alice" },
        { id: 2, name: "Bob" },
      ]),
    );
  } else {
    res.writeHead(404);
    res.end("<h1>404 - Page introuvable</h1>");
  }
});

server.listen(3000, () => {
  console.log("Serveur démarré sur http://localhost:3000");
});
