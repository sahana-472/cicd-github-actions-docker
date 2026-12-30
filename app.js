
const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        "Content-Type": "text/html"
    });

    res.end(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>DevOps CI/CD Project</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    text-align: center;
                    background: #eef2f7;
                    padding-top: 100px;
                }
                .container {
                    background: white;
                    padding: 35px;
                    margin: auto;
                    max-width: 600px;
                    border-radius: 12px;
                }
                h1 { color: #2563eb; }
                p { color: #444; }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Welcome to My DevOps Project - Version 2!</h1>
                <h2>CI/CD Pipeline with GitHub Actions & Docker</h2>
                <p>Application deployed successfully using Docker.</p>
                <p>Automated build and testing using GitHub Actions.</p>
                <h3>Status: Deployment Successful</h3>
            </div>
        </body>
        </html>
    `);
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, "0.0.0.0", () => {
    console.log(`Application running on port ${PORT}`);
});

module.exports = server;
