import * as tf from '@tensorflow/tfjs';
import { readFile } from 'node:fs/promises';
import { PNG } from 'pngjs';

import {
    IMAGE_HEIGHT,
    IMAGE_WIDTH,
    IMAGE_CHANNELS,
    IMAGE_SIZE,
    NUM_CLASSES,
    NUM_TRAIN_ELEMENTS,
    NUM_TEST_ELEMENTS,
    } from '../../../../shared/config/mnist.config.js';

const PNG_CHANNELS = 4; // RGBA

export const loadTestDataset = async () => {

    const imagesPath = new URL('../../../../client/public/datasets/mnist/mnist_images.png', import.meta.url);
    const labelsPath = new URL('../../../../client/public/datasets/mnist/mnist_labels_uint8', import.meta.url);

    const imagesBuffer = await readFile(imagesPath);
    const labelsBuffer = await readFile(labelsPath);

    const png = PNG.sync.read(imagesBuffer);
    const { data } = png;

    const testImages = new Float32Array(NUM_TEST_ELEMENTS * IMAGE_SIZE);
    
    for(let i = 0; i < testImages.length; i++) {
        const sourceIndex = IMAGE_SIZE * NUM_TRAIN_ELEMENTS + i;
        testImages[i] = data[sourceIndex * PNG_CHANNELS] / 255;
    }

    const testLabels = labelsBuffer.subarray(NUM_TRAIN_ELEMENTS *NUM_CLASSES, (NUM_TEST_ELEMENTS + NUM_TRAIN_ELEMENTS) * NUM_CLASSES);

    const xs = tf.tensor4d(testImages, [NUM_TEST_ELEMENTS, IMAGE_HEIGHT, IMAGE_WIDTH, IMAGE_CHANNELS]);
    const labels = tf.tensor2d(testLabels, [NUM_TEST_ELEMENTS, NUM_CLASSES]);

    return { xs, labels, numSamples: NUM_TEST_ELEMENTS };
}