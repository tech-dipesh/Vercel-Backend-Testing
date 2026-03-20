import express from "express";

const app = express();
app.use(express.json());

const users = []; // mock db

// HOME
app.get("/", (req, res) => {
  res.json({
    status: "ok",
    message: "Welcome to the API 🚀",
    version: "1.0.0",
    endpoints: {
      home:   "GET  /",
      signup: "POST /auth/signup",
      login:  "POST /auth/login",
    },
  });
});

// SIGNUP
app.post("/auth/signup", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password)
    return res.status(400).json({ error: "name, email and password are required" });

  if (users.find((u) => u.email === email))
    return res.status(409).json({ error: "Email already registered" });

  const user = { id: users.length + 1, name, email, password };
  users.push(user);

  res.status(201).json({ message: "User created", user: { id: user.id, name, email } });
});

// LOGIN
app.post("/auth/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ error: "email and password are required" });

  const user = users.find((u) => u.email === email && u.password === password);

  if (!user)
    return res.status(401).json({ error: "Invalid credentials" });

  res.json({ message: "Login successful", token: `mock-token-${user.id}`, user: { id: user.id, name: user.name, email } });
});

app.listen(3000, () => console.log("Server running → http://localhost:3000"));