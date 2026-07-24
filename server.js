const express = require("express");

const app = express();

const studentRoutes = require("./routes/students");

app.use(express.json());

app.use("/students", studentRoutes);

app.get("/", (req, res) => {
    res.send(`
        <h1>🚀 AWS EC2 Deployment Successful</h1>

        <h3>Welcome to my first Node.js application!</h3>

        <p>Developer : Pavan</p>

        <p>Technology Stack</p>

        <ul>
            <li>Node.js</li>
            <li>Express.js</li>
            <li>AWS EC2</li>
        </ul>
    `);
});

app.get("/health", (req, res) => {
    res.json({
        status: "Running",
        message: "Server is healthy",
        timestamp: new Date()
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});