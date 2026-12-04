import express from 'express';
import { initialize, globalModel, status, clientUpdate } from '../controllers/federated.controller.js';

const federatedRouter = express.Router();

// POST / initialize
federatedRouter.post('/initialize', initialize);

// GET / global model
federatedRouter.get('/global-model', globalModel);

// GET / status
federatedRouter.get('/status', status);

//POST / client update
federatedRouter.post('/client-update', clientUpdate);

export default federatedRouter;