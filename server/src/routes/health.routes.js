import  getHealth from "../controllers/health.controller.js";
import express from "express";

const healthRouter = express.Router();

healthRouter.get("/health", getHealth);

export default healthRouter;