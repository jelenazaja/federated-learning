
export const fedAvg = (clientUpdates) => {

    if(!clientUpdates || clientUpdates.length === 0) {
        throw new Error('No client updates provided for aggregation.');
    }

    const totalSamples = clientUpdates.reduce((sum, update) => sum + update.numSamples, 0);
    const globalWeights = clientUpdates[0].weights.map(weight => ({
        shape: [...weight.shape],
        values: new Array(weight.values.length).fill(0) 
    }));

    for(const client of clientUpdates){
        const factor = client.numSamples / totalSamples;
        
        for(let i = 0; i < globalWeights.length; i++){
            for(let j = 0; j < globalWeights[i].values.length; j++){
                globalWeights[i].values[j] += client.weights[i].values[j] * factor;
             }

        }
    }

    return globalWeights;
}