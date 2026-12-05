import { 
    IMAGE_HEIGHT, 
    IMAGE_WIDTH, 
    IMAGE_CHANNELS, 
    NUM_CLASSES  } from '../config/mnist.config.js';

import {
    KERNEL_SIZE,
    CONV1_FILTERS,
    CONV2_FILTERS,
    CONV_STRIDES,
    POOL_SIZE,
    POOL_STRIDES,
    PADDING,
    HIDDEN_UNITS
} from '../config/training.config.js';

export const createCNN = (tf, seed = 101) => {
    
    const model = tf.sequential();

    model.add(tf.layers.conv2d({
            inputShape: [IMAGE_HEIGHT, IMAGE_WIDTH, IMAGE_CHANNELS], 
            kernelSize: KERNEL_SIZE, 
            filters: CONV1_FILTERS, 
            activation: 'relu', 
            strides: CONV_STRIDES, 
            padding: PADDING,
            kernelInitializer: tf.initializers.glorotUniform({ seed }),
            biasInitializer: tf.initializers.zeros()
        }));
    
        model.add(tf.layers.maxPooling2d({ poolSize: [POOL_SIZE, POOL_SIZE], strides: POOL_STRIDES, padding: PADDING} ));
    
        model.add(tf.layers.conv2d({
            kernelSize: KERNEL_SIZE, 
            filters: CONV2_FILTERS, 
            activation: 'relu', 
            strides: CONV_STRIDES, 
            padding: PADDING,
            kernelInitializer: tf.initializers.glorotUniform({ seed: seed + 1 }),
            biasInitializer: tf.initializers.zeros()
        }));
    
        model.add(tf.layers.maxPooling2d({ poolSize: [POOL_SIZE, POOL_SIZE], strides: POOL_STRIDES, padding: PADDING }));
    
        model.add(tf.layers.flatten());
    
        model.add(tf.layers.dense({units: HIDDEN_UNITS, activation: 'relu', kernelInitializer: tf.initializers.glorotUniform({ seed: seed + 2 }), biasInitializer: tf.initializers.zeros()}));
    
        model.add(tf.layers.dense({units: NUM_CLASSES, activation: 'softmax', kernelInitializer: tf.initializers.glorotUniform({ seed: seed + 3 }), biasInitializer: tf.initializers.zeros()}));
    
        return model;

}