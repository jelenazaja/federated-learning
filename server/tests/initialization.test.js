import test from "node:test";
import assert from "node:assert/strict";
import * as tf from "@tensorflow/tfjs";

import { createCNN } from "../../shared/ml/model.js";
import { serializeWeights } from "../../shared/ml/weights.js";

test("Same seed produces identical initial weights", async () => {

    const modelA = createCNN(tf, 101);
    const modelB = createCNN(tf, 101);

    try {

        // Serialize weights of model A
        const weightsA = serializeWeights(modelA);

        // Serialize weights of model B
        const weightsB = serializeWeights(modelB);

        // Assert that weights are identical
        assert.deepEqual(weightsA, weightsB);

    } finally {

        modelA.dispose();
        modelB.dispose();
    }
});

test("Different seeds produce different initial weights", async () => {

    const modelA = createCNN(tf, 101);
    const modelB = createCNN(tf, 102);

    try {

        // Serialize both models
        const weightsA = serializeWeights(modelA);
        const weightsB = serializeWeights(modelB);

        // Assert that weights are different
        assert.notDeepEqual(weightsA, weightsB);

    } finally {

        modelA.dispose();
        modelB.dispose();
    }
});