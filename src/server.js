const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3000;

// In-memory user data
const users = [];

// Middleware to parse JSON bodies
app.use(bodyParser.json());

// CORS configuration to allow requests from localhost:3000 with credentials
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

// Route to handle user registration
app.post('/user/register', (req, res) => {
  const { username, email, password } = req.body;

  // Check if user already exists
  const existingUser = users.find(user => user.email === email);
  if (existingUser) {
    return res.status(400).json({ message: 'User already exists' });
  }

  // Create new user object
  const newUser = { username, email, password };
  users.push(newUser);

  res.status(201).json({ message: 'User registered successfully' });
});

// Route to handle user login
app.post('/user/login', (req, res) => {
  // Your login logic here
  
  // Set Access-Control-Allow-Origin header based on the requesting origin
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:3000');
  
  // Send response
  res.status(200).json({ token: 'ajsonwebtoken', token_type: 'Bearer', expires_in: 86400 });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
