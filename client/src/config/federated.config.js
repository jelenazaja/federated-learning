export const POLLING_INTERVAL = 2000; 

export const DEFAULT_EXPERIMENT_CONFIG = {
    numberOfClients: 3,
    totalRounds: 10,
    localEpochs: 2,
    batchSize: 32,
    learningRate: 0.01,
    scenario: "iid",
    quantization: "none",
    seed: 101
}