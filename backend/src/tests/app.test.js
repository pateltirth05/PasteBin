import request from "supertest"
import app from "../app.js"

describe("GET /",()=>{
    test("Should return working",async()=>{
        const response=await request(app).get("/")
        expect(response.status).toBe(200);
        expect(response.text).toBe("Working")
    })
})