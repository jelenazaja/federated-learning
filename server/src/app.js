import express from "express";
import cors from "cors";
import { CLIENT_URL } from "./config/server.config.js";
import healthRouter from "./routes/health.routes.js";

const app = express();

app.use(cors({ origin: CLIENT_URL }));
app.use(express.json());

app.use('/api', healthRouter);


export default app;