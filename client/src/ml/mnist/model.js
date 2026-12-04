import * as tf from '@tensorflow/tfjs';
import { LEARNING_RATE } from '../../../../shared/config/training.config.js';
import { createCNN } from '../../../../shared/ml/model.js';

export const createModel = (learningRate = LEARNING_RATE) => {
   
    const model = createCNN(tf);
    model.compile({ optimizer: tf.train.sgd(learningRate), loss: 'categoricalCrossentropy', metrics: ['accuracy']});

    return model;
    
} 
