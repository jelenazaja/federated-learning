import * as tf from '@tensorflow/tfjs';
import { loadTestDataset } from '../ml/mnist/testDataset.js';
import { createCNN } from '../../../shared/ml/model.js';
import { applyWeights } from '../../../shared/ml/weights.js';

let testData = null;

export const initializeTestDataset = async () => {

   if(testData !== null) {
        return testData;
   }
   testData = await loadTestDataset();
}

export const evaluateGlobalModel = ( globalWeights, config ) => {

    if(testData === null) { 
        throw new Error("Test dataset not initialized.");
    }

    const model = createCNN(tf, config.seed);
    const optimizer = tf.train.sgd(config.learningRate);

    let evaluationResults = null;
    
    try {
    
        model.compile({ optimizer, loss: 'categoricalCrossentropy', metrics: ['accuracy'] });
        applyWeights(tf, model, globalWeights);

        const startTime = performance.now();

        evaluationResults = model.evaluate(testData.xs, testData.labels, { batchSize: config.batchSize });
        const [ lossTensor, accuracyTensor ] = evaluationResults;
        const loss = lossTensor.dataSync()[0];
        const accuracy = accuracyTensor.dataSync()[0];

        const evaluationDuration = (performance.now() - startTime) / 1000;

        return {
            loss,
            accuracy,
            evaluationDuration
        }

    } finally {

       if(evaluationResults !== null) {
            tf.dispose(evaluationResults);
        }

        optimizer.dispose();
        model.dispose();
    }

}