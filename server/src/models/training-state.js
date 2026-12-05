
export const createTrainingState = () => {
    return {
        status: 'idle', 
        currentRound: 0,
        globalWeights: null,
        config: null,
        initialEvaluation: null,
        clientUpdates: new Map(),
        history: []

    }
}