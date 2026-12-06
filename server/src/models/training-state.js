
export const createTrainingState = () => {
    return {
        status: 'idle', 
        currentRound: 0,
        globalWeights: null,
        config: null,
        initialEvaluation: null,
        communication: {
            uploadBytes: 0,
            downloadBytes: 0,
            totalBytes: 0
        },
        clientUpdates: new Map(),
        history: []

    }
}