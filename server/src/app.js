import express from "express";
import cors from "cors";
import { CLIENT_URL } from "./config/server.config.js";
import healthRouter from "./routes/health.routes.js";
import federatedRouter from "./routes/federated.routes.js";

const app = express();

app.use(cors({ origin: CLIENT_URL }));
app.use(express.json({ limit: '10mb', 
    verify: (req, res, buf) => {
        req.bodyBytes = buf.length;
        }
}));

app.use('/api', healthRouter);
app.use('/api/federated', federatedRouter);


export default app;