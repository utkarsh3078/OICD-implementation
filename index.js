const express = require("express");
const app = express();

app.get("/.well-known/openid-configuration", (req, res) => {
  res.json({
    issuer: "http://localhost:3000",
    authorization_endpoint: "http://localhost:3000/login",
    token_endpoint: "",
    userinfo_endpoint: "http://localhost:3000/userinfo",
    jwks_uri: "http://localhost:3000/publlic-crtificates",
  });
});

app.listen(3000, () => {
  console.log("Server is runnning on port 3000");
});
