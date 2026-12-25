import "./setup.js";
import mongoose from "mongoose";
import request from "supertest";
import app from "../app.js";
// describe("MongoDB connection", () => {
//     test("Should connect to the test database", () => {
//         expect(mongoose.connection.readyState).toBe(1);
//     });
// });


describe("POST /api - Create Snippet", () => {

    test("Should create a snippet successfully", async () => {
        const response = await request(app)
            .post("/api")
            .send({
                code: "console.log('Hello World')",
                language: "javascript"
            });

        expect(response.status).toBe(201);
        expect(response.body.success).toBe(true);
    });

    test("Should reject when code is missing", async () => {
        const response = await request(app)
            .post("/api")
            .send({
                language: "javascript"
            });

        expect(response.status).toBe(400);
    });

    test("Should reject when language is missing", async () => {
        const response = await request(app)
            .post("/api")
            .send({
                code: "console.log('Hello World')"
            });

        expect(response.status).toBe(400);
    });

    test("Should reject when both code and language are missing", async () => {
        const response = await request(app)
            .post("/api")
            .send({});

        expect(response.status).toBe(400);
    });

    test("Should reject empty code", async () => {
        const response = await request(app)
            .post("/api")
            .send({
                code: "",
                language: "javascript"
            });

        expect(response.status).toBe(400);
    });

    test("Should reject empty language", async () => {
        const response = await request(app)
            .post("/api")
            .send({
                code: "console.log('Hello World')",
                language: ""
            });

        expect(response.status).toBe(400);
    });
});
