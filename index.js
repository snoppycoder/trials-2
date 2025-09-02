const express = require("express");
const app = express();
const port = 3000;
app.set("trust proxy", true);
app.get("/", (req, res) => {
  const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress;
  console.log(ip);
  res.send(`Your IP address is: ${ip}`);
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
