const bcrypt = require("bcrypt");
let users = [];

exports.registerUser = async (req, res) => {
  const { username, email, password } = req.body;
  const hash = await bcrypt.hash(password, 10);
  users.push({ username, email, password: hash });
  res.json({ message: "Registered" });
};

exports.loginUser = async (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  if (!user) return res.json({ message: "User not found" });

  const ok = await bcrypt.compare(password, user.password);
  res.json({ message: ok ? "Login success" : "Wrong password" });
};