require("dotenv").config();
const http = require("http");

const PORT = process.env.PORT || 3000;

let users = [
  { id: 1, name: "Alice", email: "alice@mail.com" },
  { id: 2, name: "Bob", email: "bob@mail.com" },
];

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Access-Control-Allow-Origin", "*");

  // GET /api/users — tous les utilisateurs
  if (req.method === "GET" && req.url === "/api/users") {
    res.writeHead(200);
    res.end(JSON.stringify(users));

    // GET /api/users/:id — un seul utilisateur
  } else if (req.method === "GET" && req.url.startsWith("/api/users/")) {
    const id = parseInt(req.url.split("/")[3]);
    const user = users.find((u) => u.id === id);
    if (user) {
      res.writeHead(200);
      res.end(JSON.stringify(user));
    } else {
      res.writeHead(404);
      res.end(JSON.stringify({ error: "Utilisateur introuvable" }));
    }

    // POST /api/users — creer un utilisateur
  } else if (req.method === "POST" && req.url === "/api/users") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      const newUser = JSON.parse(body);
      newUser.id = users.length + 1;
      users.push(newUser);
      res.writeHead(201);
      res.end(JSON.stringify({ success: true, user: newUser }));
    });

    // DELETE /api/users/:id — supprimer un utilisateur
  } else if (req.method === "DELETE" && req.url.startsWith("/api/users/")) {
    const id = parseInt(req.url.split("/")[3]);
    const index = users.findIndex((u) => u.id === id);
    if (index !== -1) {
      users.splice(index, 1);
      res.writeHead(200);
      res.end(
        JSON.stringify({ success: true, message: "Utilisateur supprime" }),
      );
    } else {
      res.writeHead(404);
      res.end(JSON.stringify({ error: "Utilisateur introuvable" }));
    }
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: "Route introuvable" }));
  }
});

server.listen(PORT, () => {
  console.log(`Serveur sur http://localhost:${PORT}`);
});
