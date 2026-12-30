
const test = require("node:test");
const assert = require("node:assert");
const http = require("http");

const server = require("../app");

test("Application should respond successfully", async () => {
    const response = await new Promise((resolve, reject) => {
        http.get("http://localhost:3000", (res) => {
            let data = "";

            res.on("data", chunk => data += chunk);

            res.on("end", () => {
                resolve({
                    statusCode: res.statusCode,
                    body: data
                });
            });
        }).on("error", reject);
    });

    assert.strictEqual(response.statusCode, 200);
    assert.match(response.body, /Welcome to My DevOps Project/);
});

test("Application should display deployment status", async () => {
    const response = await new Promise((resolve, reject) => {
        http.get("http://localhost:3000", (res) => {
            let data = "";

            res.on("data", chunk => data += chunk);

            res.on("end", () => resolve(data));
        }).on("error", reject);
    });

    assert.match(response, /Deployment Successful/);
});

test.after(() => {
    server.close();
});
