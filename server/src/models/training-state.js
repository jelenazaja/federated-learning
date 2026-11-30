
export const createTrainingState = () => {
    return {
        status: 'idle', 
        currentRound: 0,
        globalWeights: null,
        config: null,
        clientUpdates: new Map(),
        history: []

    }
}