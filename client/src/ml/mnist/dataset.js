/**
 * @license
 * Copyright 2018 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */

import * as tf from '@tensorflow/tfjs';

/*
import { 
    IMAGE_HEIGHT,
    IMAGE_WIDTH,
    IMAGE_SIZE,
    NUM_CLASSES,
    NUM_DATASET_ELEMENTS,
    NUM_TRAIN_ELEMENTS,
    LABELS_PATH,
    IMAGES_PATH,
} from '../../config/mnist.config';
 */

import { 
    IMAGE_HEIGHT,
    IMAGE_WIDTH,
    IMAGE_SIZE,
    NUM_CLASSES,
    NUM_DATASET_ELEMENTS,
    NUM_TRAIN_ELEMENTS,
    LABELS_PATH,
    IMAGES_PATH,
    IMAGE_CHANNELS
} from '../../../../shared/config/mnist.config.js';

/**
 * A class that fetches the sprited MNIST dataset and provide data as
 * tf.Tensors.
 */
export class MnistData {
  constructor() {}

  async load() {
    // Make a request for the MNIST sprited image.
    const img = new Image();
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const imgRequest = new Promise((resolve, reject) => {
      img.crossOrigin = '';
      img.onload = () => {
        img.width = img.naturalWidth;
        img.height = img.naturalHeight;

        const datasetBytesBuffer =
            new ArrayBuffer(NUM_DATASET_ELEMENTS * IMAGE_SIZE * 4);

        const chunkSize = 5000;
        canvas.width = img.width;
        canvas.height = chunkSize;

        for (let i = 0; i < NUM_DATASET_ELEMENTS / chunkSize; i++) {
          const datasetBytesView = new Float32Array(
              datasetBytesBuffer, i * IMAGE_SIZE * chunkSize * 4,
              IMAGE_SIZE * chunkSize);
          ctx.drawImage(
              img, 0, i * chunkSize, img.width, chunkSize, 0, 0, img.width,
              chunkSize);

          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

          for (let j = 0; j < imageData.data.length / 4; j++) {
            // All channels hold an equal value since the image is grayscale, so
            // just read the red channel.
            datasetBytesView[j] = imageData.data[j * 4] / 255;
          }
        }
        this.datasetImages = new Float32Array(datasetBytesBuffer);

        resolve();
      };
      //dodano
      img.onerror = () => {
            reject(new Error("Greška pri učitavanju MNIST slika."));
        };
      img.src = IMAGES_PATH;
    });

    const labelsRequest = fetch(LABELS_PATH);
    const [imgResponse, labelsResponse] =
        await Promise.all([imgRequest, labelsRequest]);
    //dodano
    if (!labelsResponse.ok) {
        throw new Error("Greška pri učitavanju MNIST oznaka.");
        }

    this.datasetLabels = new Uint8Array(await labelsResponse.arrayBuffer());

    // Slice the the images and labels into train and test sets.
    this.trainImages =
        this.datasetImages.slice(0, IMAGE_SIZE * NUM_TRAIN_ELEMENTS);
    this.testImages = this.datasetImages.slice(IMAGE_SIZE * NUM_TRAIN_ELEMENTS);
    this.trainLabels =
        this.datasetLabels.slice(0, NUM_CLASSES * NUM_TRAIN_ELEMENTS);
    this.testLabels =
        this.datasetLabels.slice(NUM_CLASSES * NUM_TRAIN_ELEMENTS);
  }

  /**
   * Get all training data as a data tensor and a labels tensor.
   *
   * @returns
   *   xs: The data tensor, of shape `[numTrainExamples, 28, 28, 1]`.
   *   labels: The one-hot encoded labels tensor, of shape
   *     `[numTrainExamples, 10]`.
   */
  getTrainData() {
    const xs = tf.tensor4d(
        this.trainImages,
        [this.trainImages.length / IMAGE_SIZE, IMAGE_HEIGHT, IMAGE_WIDTH, 1]);
    const labels = tf.tensor2d(
        this.trainLabels, [this.trainLabels.length / NUM_CLASSES, NUM_CLASSES]);
    return {xs, labels};
  }

  /**
   * Get all test data as a data tensor and a labels tensor.
   *
   * @param {number} numExamples Optional number of examples to get. If not
   *     provided,
   *   all test examples will be returned.
   * @returns
   *   xs: The data tensor, of shape `[numTestExamples, 28, 28, 1]`.
   *   labels: The one-hot encoded labels tensor, of shape
   *     `[numTestExamples, 10]`.
   */
  getTestData(numExamples) {
    let xs = tf.tensor4d(
        this.testImages,
        [this.testImages.length / IMAGE_SIZE, IMAGE_HEIGHT, IMAGE_WIDTH, 1]);
    let labels = tf.tensor2d(
        this.testLabels, [this.testLabels.length / NUM_CLASSES, NUM_CLASSES]);

    if (numExamples != null) {
      xs = xs.slice([0, 0, 0, 0], [numExamples, IMAGE_HEIGHT, IMAGE_WIDTH, 1]);
      labels = labels.slice([0, 0], [numExamples, NUM_CLASSES]);
    }
    return {xs, labels};
  }

  //dodano
  getClientData(indices){
    const numSamples = indices.length;
    const images = new Float32Array(numSamples * IMAGE_SIZE);
    const labels = new Uint8Array(numSamples * NUM_CLASSES);

    for(let i = 0; i < numSamples; i++){
        const sourceIndex = indices[i];
        const image = this.trainImages.subarray(sourceIndex * IMAGE_SIZE, (sourceIndex + 1) * IMAGE_SIZE);
        images.set(image, i * IMAGE_SIZE);

        const label = this.trainLabels.subarray(sourceIndex * NUM_CLASSES, (sourceIndex + 1) * NUM_CLASSES);
        labels.set(label, i * NUM_CLASSES);
    }

    const xs = tf.tensor4d(images, [numSamples, IMAGE_HEIGHT, IMAGE_WIDTH, IMAGE_CHANNELS]);
    const labelsTensor = tf.tensor2d(labels, [numSamples, NUM_CLASSES]);

    return { xs, labels: labelsTensor };
  }
}