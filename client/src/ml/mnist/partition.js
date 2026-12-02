import { shuffle } from '../../../../shared/utils/random.js';
import { NUM_CLASSES } from '../../../../shared/config/mnist.config.js';
import { SHARDS_PER_CLIENT } from '../../../../shared/config/partition.config.js';

export const createIndices = (numSamples) => {
    return Array.from({ length: numSamples}, (_, i) => i);  
}

export const splitIndices = (indices, clientCount) => {
    const partitions = [];

    const baseSize = Math.floor(indices.length / clientCount);
    const remainder = indices.length % clientCount;

    let start = 0;
    for(let i = 0; i < clientCount; i++){
        const size = baseSize + (i < remainder ? 1 : 0);
        const end = start + size;
        partitions.push(indices.slice(start, end));
        start = end;
    }
    return partitions;
}

export const createIIDPartitions = (numSamples, clientCount, seed) => {
    const indices = createIndices(numSamples);
    const shuffledIndices = shuffle(indices, seed);
    return splitIndices(shuffledIndices, clientCount);
}

export const getLabel = (labels, sampleIndex) => {
    const start = sampleIndex * NUM_CLASSES;
    const end = start + NUM_CLASSES;
    const oneHot = labels.slice(start, end);
    return oneHot.indexOf(1);
    
}

export const createNonIIDPartitions = (labels, clientCount, numSamples, seed) => {

    const shardsPerClient = SHARDS_PER_CLIENT;
    const totalShards = clientCount * shardsPerClient;

    const indices = createIndices(numSamples);
    const shuffledIndices = shuffle(indices, seed);

    shuffledIndices.sort((a,b) => { return getLabel(labels, a) - getLabel(labels, b) });

    const shards = splitIndices(shuffledIndices, totalShards);

    const shuffledShards = shuffle(shards, seed + 1);

    const partitions = [];
    for(let i = 0; i < clientCount; i++){
        const start = i * shardsPerClient;
        const end = start + shardsPerClient;
        partitions.push(shuffledShards.slice(start, end).flat());
    }

    return partitions;

}

export const partitionDataset = (labels, clientCount, numSamples, scenario, seed) => {

    if(scenario === 'iid') return createIIDPartitions(numSamples, clientCount, seed);
    if(scenario === 'non-iid') return createNonIIDPartitions(labels, clientCount, numSamples, seed);
    else throw new Error('Invalid scenario. Must be either "iid" or "non-iid".');
}

export const getClassDistribution = (labels, indices) => {

    const distribution = Array(NUM_CLASSES).fill(0);
    for(const index of indices){
        const labelOfSample = getLabel(labels, index);
        distribution[labelOfSample]++;
    }
    return distribution;
}

export const validatePartitions = (partitions, numSamples) => {

    const allIndices = partitions.flat();
    const uniqueIndices = new Set(allIndices);

    const correctTotal = allIndices.length === numSamples;
    const noDuplicate = uniqueIndices.size === numSamples;

    const validBoundaries = allIndices.every(index => Number.isInteger(index) && index >= 0 && index < numSamples);
    const noMissingSamples = createIndices(numSamples).every(index => uniqueIndices.has(index));

    return {
        valid: correctTotal && noDuplicate && validBoundaries && noMissingSamples,
        correctTotal,
        noDuplicate,
        validBoundaries,
        noMissingSamples
    }
}