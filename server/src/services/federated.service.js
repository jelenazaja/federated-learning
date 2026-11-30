import * as tf from "@tensorflow/tfjs";

import { createTrainingState } from "../models/training-state.js";
import { serializeWeights } from "../../../shared/ml/weights.js";
import { createCNN } from "../../../shared/ml/model.js";


const validateExperimentConfig = (config) => { 

    if(!config || typeof config !== 'object' || Array.isArray(config)) {
        throw new Error("Invalid experiment configuration: config must be an object.");
    }

    if(!Number.isInteger(config.numberOfClients) || config.numberOfClients <= 0) {
        throw new Error("Invalid number of clients!");
    }

    if(!Number.isInteger(config.totalRounds) || config.totalRounds <= 0) {
        throw new Error("Invalid number of rounds!");
    }

    if(!Number.isInteger(config.localEpochs) || config.localEpochs <= 0) {
        throw new Error("Invalid number of local epochs!");
    }

    if(!Number.isInteger(config.batchSize) || config.batchSize <= 0) {
        throw new Error("Invalid batch size!");
    }

    if(!Number.isFinite(config.learningRate) || config.learningRate <= 0) {
        throw new Error("Invalid learning rate!");
    }
}

let state = createTrainingState(); 

export const initializeExperiment = (config) => {
    
    if(state && ['initialized', 'running'].includes(state.status)) {
        throw new Error("An active experiment already exists!");
    }

    validateExperimentConfig(config);

    const newState = {
        status: 'idle',
        currentRound: 0,
        globalWeights: null,
        config: {},
        clientUpdates: new Map(),
        history: []
    }

    const model = createCNN(tf);

    try {
        const weights = serializeWeights(model);
        newState.globalWeights = weights;
        newState.config = {...config};
        newState.status = 'initialized';
    } finally {
        model.dispose();
    }

    state = newState;

    return {
        status: state.status,
        currentRound: state.currentRound,
        config: state.config
    }

}

export const getGlobalModel = () => {

    if(!state || !['initialized', 'running'].includes(state.status)) {
        throw new Error("Experiment is not initialized yet!");
    }

    return {
        status: state.status,
        currentRound: state.currentRound,
        globalWeights: state.globalWeights
    }
}

export const getExperimentStatus = () => {
    return {
        status: state.status,
        currentRound: state.currentRound,
        config: state.config,
        receivedUpdates: state.clientUpdates.size,
    }
}