import * as tf from "@tensorflow/tfjs";

import { createTrainingState } from "../models/training-state.js";
import { serializeWeights, validateWeights } from "../../../shared/ml/weights.js";
import { createCNN } from "../../../shared/ml/model.js";
import { SHARDS_PER_CLIENT } from "../../../shared/config/partition.config.js";
import { NUM_TRAIN_ELEMENTS } from "../../../shared/config/mnist.config.js";
import { fedAvg } from "./aggregation.service.js"; 
import { initializeTestDataset, evaluateGlobalModel } from "./evaulation.service.js";
import {calculateRoundCommunication } from '../../../shared/utils/communication.js';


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

    if(!['iid', 'non-iid'].includes(config.scenario)) {
        throw new Error("Invalid scenario! Must be either 'iid' or 'non-iid'.");
    }

    if(config.scenario === 'non-iid' && config.numberOfClients * SHARDS_PER_CLIENT > NUM_TRAIN_ELEMENTS) {
        throw new Error(`Too many clients for the number of training samples! Each client requires ${SHARDS_PER_CLIENT} shards, but there are only ${NUM_TRAIN_ELEMENTS} training samples.`);
    }

    if(config.numberOfClients > NUM_TRAIN_ELEMENTS) {
        throw new Error(`Too many clients for the number of training samples! There are only ${NUM_TRAIN_ELEMENTS} training samples.`);
    }

    if (!Number.isInteger(config.seed) || config.seed < 0 || config.seed > 4294967292) {
        throw new Error("Invalid seed");
    }
}

let state = createTrainingState(); 

export const initializeExperiment = async (config) => {
    
    if(state && ['initialized', 'initializing', 'aggregating', 'running'].includes(state.status)) {
        throw new Error("An active experiment already exists!");
    }

    validateExperimentConfig(config);

    state = {
        status: 'initializing',
        currentRound: 0,
        globalWeights: null,
        config: {...config},
        initialEvaluation: null,
        communication: {
            uploadBytes: 0,
            downloadBytes: 0,
            totalBytes: 0
        },
        clientUpdates: new Map(),
        history: []
    }

    await initializeTestDataset();
    const model = createCNN(tf, config.seed);

    try {
        const weights = serializeWeights(model);
        state.globalWeights = weights;
        const initialEvaluation = evaluateGlobalModel(weights, config);
        state.initialEvaluation = initialEvaluation;

        state.status = 'initialized';
        
    } catch (error) {
        state.status = 'failed';
        throw error;
    } finally {
        model.dispose();
    }

    return {
        status: state.status,
        currentRound: state.currentRound,
        config: state.config,
        initialEvaluation: state.initialEvaluation
    }

}

export const getGlobalModel = () => {

    if(!state || !['initialized', 'running', 'completed'].includes(state.status)) {
        throw new Error("Experiment is not initialized yet!");
    }

    return {
        status: state.status,
        currentRound: state.currentRound,
        globalWeights: state.globalWeights
    }
}

export const getExperimentStatus = () => {

    if(state.status === 'idle') {
        return {
            status: 'idle'
        };
    }

    return {
        status: state.status,
        currentRound: state.currentRound,
        config: state.config,
        initialEvaluation: state.initialEvaluation,
        receivedUpdates: state.clientUpdates.size,
        expectedUpdates: state.config?.numberOfClients ?? 0,
        submittedClientIds: Array.from(state.clientUpdates.keys()),
        communication: state.communication,
        history: state.history
    }
}

export const validateNumSamples = (clientId, numSamples, config) => {

    if(!Number.isInteger(numSamples) || numSamples <= 0) {
        return false;
    }

    const numberOfClients = config.numberOfClients;

    if(config.scenario === 'iid') {
        const baseSize = Math.floor(NUM_TRAIN_ELEMENTS / numberOfClients);
        const remainder = NUM_TRAIN_ELEMENTS % numberOfClients;
        const expectedSize = baseSize + (clientId < remainder ? 1 : 0);
        return numSamples === expectedSize;
    }

    if(config.scenario === 'non-iid') {
        const numberOfShards = numberOfClients * SHARDS_PER_CLIENT;
        const minShardSize = Math.floor(NUM_TRAIN_ELEMENTS / numberOfShards);
        const maxShardSize = Math.ceil(NUM_TRAIN_ELEMENTS / numberOfShards);

        return numSamples >= SHARDS_PER_CLIENT * minShardSize && numSamples <= SHARDS_PER_CLIENT * maxShardSize;
    } 

    return false;
}

export const submitClientUpdate = (update, uploadBytes) => {

    const {
        clientId,
        round,
        numSamples,
        weights,
        trainingDuration,
        trainingHistory,
        downloadBytes
    } = update;

    console.log(`Received update from client ${clientId} for round ${round}.`);

    if(!state || !['initialized', 'running'].includes(state.status)) {
        throw new Error("Experiment is not active yet!");
    }

    if(round !== state.currentRound) {
        throw new Error(`Client update round mismatch! Expected: ${state.currentRound}, Received: ${round}`);
    }

    if(state.clientUpdates.has(clientId)) {
        throw new Error(`Client ${clientId} has already submitted an update for round ${round}`);
    }

    if(!Number.isInteger(clientId) || clientId < 0 || clientId >= state.config.numberOfClients) {
        throw new Error(`Invalid clientId: ${clientId}`);
    }

    if(!validateNumSamples(clientId, numSamples, state.config)) {
        throw new Error(`Invalid number of samples for client ${clientId}: ${numSamples}`);
    }

    if(!validateWeights(weights, state.globalWeights)){
        throw new Error(`Invalid weights submitted by client ${clientId}`);
    } 

    if (!Number.isFinite(trainingDuration) || trainingDuration < 0) {
        throw new Error(`Invalid training duration for client ${clientId}`);
    }

    if(!Number.isInteger(downloadBytes) || downloadBytes < 0) {
        throw new Error(`Invalid download bytes for client ${clientId}`);
    }

    if(!Number.isInteger(uploadBytes) || uploadBytes < 0) {
        throw new Error(`Invalid upload bytes for client ${clientId}`);
    }

    state.clientUpdates.set(clientId, {
        clientId,
        round,
        numSamples,
        weights,
        trainingDuration,
        trainingHistory, 
        uploadBytes,
        downloadBytes
    });
    state.status = 'running';

    const receivedUpdates = state.clientUpdates.size;
    const expectedUpdates = state.config.numberOfClients;
    let aggregated = false;

    if(receivedUpdates === expectedUpdates) {
        aggregateRound();
        aggregated = true;
    }

    return {
        clientId,
        submittedRound: round,
        state: state.status,
        aggregated,
        receivedUpdates: state.clientUpdates.size,
        expectedUpdates: state.config.numberOfClients,
        currentRound: state.currentRound
    }

}

export const aggregateRound =  () => {

    if(!state || !['initialized', 'running'].includes(state.status)) {
        throw new Error("Experiment is not initialized yet!");
    }

    if(state.clientUpdates.size !== state.config.numberOfClients) {
        throw new Error(`Not all client updates received for round ${state.currentRound}. Received: ${state.clientUpdates.size}, Expected: ${state.config.numberOfClients}`);
    }
    
    state.status = "aggregating";

    try {

        const clientUpdatesArray = Array.from(state.clientUpdates.values());
        const roundCommunication = calculateRoundCommunication(clientUpdatesArray);
        const aggregatedWeights = fedAvg(clientUpdatesArray);

        if(!validateWeights(aggregatedWeights, state.globalWeights)) {
            throw new Error("Aggregated weights are invalid");
        }

        const evaulation =  evaluateGlobalModel(aggregatedWeights, state.config);
        
        state.globalWeights = aggregatedWeights;
        state.currentRound += 1;

        state.communication.downloadBytes += roundCommunication.downloadBytes;
        state.communication.uploadBytes += roundCommunication.uploadBytes;
        state.communication.totalBytes += roundCommunication.totalBytes;

        const roundSummary = {
            round: state.currentRound,
            participatingClients: clientUpdatesArray.length,
            totalSamples: clientUpdatesArray.reduce((sum, update) => sum + update.numSamples, 0),

            globalLoss: evaulation.loss,
            globalAccuracy: evaulation.accuracy,
            evaluationDuration: evaulation.evaluationDuration,

            communication: roundCommunication,

            averageTrainingDuration: clientUpdatesArray.reduce((sum, update) => sum + update.trainingDuration, 0) / clientUpdatesArray.length,
            clients: clientUpdatesArray.map(update => ({
                clientId: update.clientId,
                numSamples: update.numSamples,
                trainingDuration: update.trainingDuration,
                trainingHistory: update.trainingHistory,

                uploadBytes: update.uploadBytes,
                downloadBytes: update.downloadBytes
            }))
        }

        state.history.push(roundSummary);
        
        state.clientUpdates.clear();

        if(state.currentRound >= state.config.totalRounds) {
            state.status = 'completed';
        } else {
            state.status = 'running';
        }

    } catch (error) {
        state.status = 'failed';
        throw error;
    }

}