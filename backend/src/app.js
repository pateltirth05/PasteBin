import express from "express";
import snippetRouter from "./route/snipperRoute.js";
import cors from "cors"
const app = express();
app.use(cors({
    origin:"http://localhost:5173"
}))
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Working");
});

app.use("/api", snippetRouter);

export default app;