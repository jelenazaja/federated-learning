import express from 'express';
import { initialize, globalModel, status } from '../controllers/federated.controller.js';

const federatedRouter = express.Router();

// POST / initialize
federatedRouter.post('/initialize', initialize);

// GET / global model
federatedRouter.get('/global-model', globalModel);

// GET / status
federatedRouter.get('/status', status);

export default federatedRouter;