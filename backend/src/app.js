import express from "express";
import snippetRouter from "./route/snipperRoute.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Working");
});

app.use("/api", snippetRouter);

export default app;