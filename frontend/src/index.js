const express = require('express'); // Import Express framework
const app = express();               // Create an Express app
const PORT = 3000;                   // Port your server will listen on

// Define a simple route
app.get('/', (req, res) => {
  res.send('Hello World!');          // Send "Hello World!" when someone visits /
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

