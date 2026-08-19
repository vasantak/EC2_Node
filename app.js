import dotenv from "dotenv";
dotenv.config();
import express from "express";
import http from "http";

const app = express();
// Optional: Good practice if you plan to plug in WebSockets (Socket.io) later
const server = http.createServer(app); 

app.get('/getTodos', async (req, res) => {
    try {
        // 1. Native fetch works perfectly with async/await
        const response = await fetch(process.env.CLIENT_URL);
        
        // 2. Check if the network request was successful (status 200-299)
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        // 3. Extract the JSON body data from the stream response
        const todos = await response.json();
        
        // 4. Send back data. Note: 200 is standard for reading data; 201 is for creating.
        res.status(200).json(todos);
    } catch (error) {
        console.error("Fetch Error:", error);
        res.status(500).json({ message: "Failed to fetch todos" });
    }
});

// Run server on port 2000
server.listen(2000, () => {
    console.log('Server is running seamlessly on port 2000');
});
