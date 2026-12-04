import test from "node:test";
import assert from "node:assert/strict";

import { fedAvg } from "../src/services/aggregation.service.js";

test("FedAvg calculates weighted average", () => {

    const clientUpdates = [
        {
            clientId: 0,
            numSamples: 100,
            weights: [
                {
                    shape: [2],
                    values: [2, 4]
                }
            ]
        },
        {
            clientId: 1,
            numSamples: 200,
            weights: [
                {
                    shape: [2],
                    values: [4, 6]
                }
            ]
        },
        {
            clientId: 2,
            numSamples: 300,
            weights: [
                {
                    shape: [2],
                    values: [6, 8]
                }
            ]
        }
    ];

    const result = fedAvg(clientUpdates);

    const EPSILON = 1e-6;

    //provjera broja tenzora
    assert.strictEqual(result.length, 1);
   
    //provjera oblika tenzora
    assert.deepStrictEqual(result[0].shape,[2]);

    //provjera broja vrijednosti tezora
    assert.strictEqual(result[0].values.length, 2);

    //provjera prve vrijednosti agregiranog tenzora
    assert.ok(Math.abs(result[0].values[0] - (2 * 100 + 4 * 200 + 6 * 300) / 600) < EPSILON);

    //provjera druge vrijednosti agregiranog tenzora
    assert.ok(Math.abs(result[0].values[1] - (4 * 100 + 6 * 200 + 8 * 300) / 600) < EPSILON);

});