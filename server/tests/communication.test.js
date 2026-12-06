import test from "node:test";
import assert from "node:assert/strict";

import {
    getJsonSize,
    bytesToKiB,
    bytesToMiB,
    calculateRoundCommunication
} from "../../shared/utils/communication.js";

test("Calculate JSON size in bytes", () => {

    const data = {
        x: 1
    };

    const result = getJsonSize(data);

    // Assert expected result
    assert.strictEqual(result, 7); 
});

test("Convert bytes to MiB", () => {

    const result = bytesToMiB(1048576);

    // Assert expected result
    assert.strictEqual(result, 1);
});

test("Calculate round communication costs", () => {

    const clientUpdates = [
        {
            clientId: 0,
            uploadBytes: 100,
            downloadBytes: 200
        },
        {
            clientId: 1,
            uploadBytes: 150,
            downloadBytes: 200
        },
        {
            clientId: 2,
            uploadBytes: 250,
            downloadBytes: 200
        }
    ];

    const result =
        calculateRoundCommunication(clientUpdates);

    // Assert total upload
    assert.strictEqual(result.uploadBytes, 500);

    // Assert total download
    assert.strictEqual(result.downloadBytes, 600);

    // Assert total communication
    assert.strictEqual(result.totalBytes, 1100);
});