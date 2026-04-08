const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// This serves all files in the current directory (like images if you download them locally)
app.use(express.static(__dirname));

// Serve the index.html file when someone visits the root URL
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
