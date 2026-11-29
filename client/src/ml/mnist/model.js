import * as tf from '@tensorflow/tfjs';
import {
    KERNEL_SIZE, 
    CONV1_FILTERS,
    CONV2_FILTERS,
    POOL_SIZE,
    POOL_STRIDES, 
    PADDING,
    CONV_STRIDES,
    HIDDEN_UNITS,
    LEARNING_RATE
} from '../../config/training.config.js';
import { IMAGE_HEIGHT, IMAGE_WIDTH, IMAGE_CHANNELS, NUM_CLASSES } from '../../config/mnist.config.js';

export const createModel = () => {
    const model = tf.sequential();

    model.add(tf.layers.conv2d({
        inputShape: [IMAGE_HEIGHT, IMAGE_WIDTH, IMAGE_CHANNELS], 
        kernelSize: KERNEL_SIZE, 
        filters: CONV1_FILTERS, 
        activation: 'relu', 
        strides: CONV_STRIDES, 
        padding: PADDING
    }));

    model.add(tf.layers.maxPooling2d({ poolSize: [POOL_SIZE, POOL_SIZE], strides: POOL_STRIDES, padding: PADDING} ));

    model.add(tf.layers.conv2d({
        kernelSize: KERNEL_SIZE, 
        filters: CONV2_FILTERS, 
        activation: 'relu', 
        strides: CONV_STRIDES, 
        padding: PADDING 
    }));

    model.add(tf.layers.maxPooling2d({ poolSize: [POOL_SIZE, POOL_SIZE], strides: POOL_STRIDES, padding: PADDING }));

    model.add(tf.layers.flatten());

    model.add(tf.layers.dense({units: HIDDEN_UNITS, activation: 'relu'}));

    model.add(tf.layers.dense({units: NUM_CLASSES, activation: 'softmax'}));

    model.compile({ optimizer: tf.train.sgd(LEARNING_RATE), loss: 'categoricalCrossentropy', metrics: ['accuracy']});

    return model;
} 
