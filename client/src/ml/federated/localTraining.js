import * as tf from '@tensorflow/tfjs';

import { MnistData } from '../mnist/dataset.js';
import { partitionDataset, getClassDistribution } from '../mnist/partition.js';
import { NUM_TRAIN_ELEMENTS } from '../../../../shared/config/mnist.config.js';
import { createModel } from '../mnist/model.js';
import { trainModel } from '../mnist/training.js';
import { applyWeights, serializeWeights } from '../../../../shared/ml/weights.js';

export const prepareClientData = async (clientId, config) => {
    const data = new MnistData();
    await data.load();

    const partitions = partitionDataset(data.trainLabels, config.numberOfClients, NUM_TRAIN_ELEMENTS, config.scenario, config.seed);
    const indices = partitions[clientId];

    const distribution = getClassDistribution(data.trainLabels, indices);

    const { xs, labels } = data.getClientData(indices);

    return {
        xs,
        labels,
        numSamples: indices.length,
        distribution
    }; 
} 

export const trainLocalModel = async (globalWeights, clientData, config, onEpochEnd) => {

    console.log("TensorFlow backend:", tf.getBackend());
    console.log("Memory before training:", tf.memory());

    console.log("XS disposed:", clientData.xs.isDisposed);
    console.log("Labels disposed:", clientData.labels.isDisposed);

    const model = createModel(config.learningRate);

    try{
        applyWeights(tf, model, globalWeights);

        const startTime = performance.now();
        const trainingHistory = await trainModel(model, clientData.xs, clientData.labels, { epochs: config.localEpochs, batchSize: config.batchSize, onEpochEnd });
        const endTime = performance.now();

        const trainingDuration = (endTime - startTime) / 1000; 

        const weights = serializeWeights(model);

        return {
            weights,
            numSamples: clientData.numSamples,
            trainingDuration,
            trainingHistory
        }
    }finally{
        model.optimizer.dispose();
        model.dispose();
         console.log("Memory after disposal:", tf.memory());

        console.log("XS disposed:", clientData.xs.isDisposed);
        console.log("Labels disposed:", clientData.labels.isDisposed);
    }
}
