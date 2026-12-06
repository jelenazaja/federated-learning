import { initializeExperiment, getGlobalModel, getExperimentStatus, submitClientUpdate } from '../services/federated.service.js';

export const initialize = async (req, res) => {
    try {
        const config = req.body;
        const experiment = await initializeExperiment(config);
        return res.status(201).json(experiment);
    } catch (error) {
        return res.status(400).json({ error: error.message });
    }
}

export const globalModel = (req, res) => {
    try {
        const model = getGlobalModel();
        return res.status(200).json(model);
    } catch (error) {
        return res.status(400).json({ error: error.message });
    }
}

export const status = (req, res) => {
    try {
        const status = getExperimentStatus();
        return res.status(200).json(status);
    } catch (error) {
        return res.status(400).json({ error: error.message });
    }
}

export const clientUpdate = (req, res) => {
    try {
        const update = req.body;
        const result = submitClientUpdate(update, req.bodyBytes);
        return res.status(200).json(result);
    } catch (error) {
        return res.status(400).json({ error: error.message });
    }
}