const express = require("express");
const bodyParser = require("body-parser");
const validator = require("validator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const helmet = require("helmet");

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));
app.use(helmet()); // ✅ Secure headers

let users = []; // demo storage

// Home page
app.get("/", (req, res) => {
  res.send(`
    <h2>Secure Register Form</h2>
    <form method="POST" action="/register">
      Email: <input name="email"><br><br>
      Password: <input name="password" type="password"><br><br>
      <button type="submit">Register</button>
    </form>
  `);
});

// SECURE REGISTER ROUTE
app.post("/register", async (req, res) => {
  const { email, password } = req.body;

  // ✅ Input validation
  if (!validator.isEmail(email)) {
    return res.send("❌ Invalid email format");
  }

  // ✅ Password hashing
  const hashedPassword = await bcrypt.hash(password, 10);

  users.push({
    email,
    password: hashedPassword
  });

  // ✅ JWT token generation
  const token = jwt.sign({ email }, "secret-key");

  res.send(`
    <h3>Registration Successful</h3>
    <p>Email validated ✔</p>
    <p>Password hashed ✔</p>
    <p>JWT Token generated ✔</p>
    <p><b>Token:</b> ${token}</p>
  `);
});

// Start server
app.listen(3000, () => {
  console.log("Secure app running on http://localhost:3000");
});
