import { getExperimentStatus, getGlobalModel, submitClientUpdate } from '../../services/federatedApi';
import { trainLocalModel } from './localTraining.js';
import { delay } from '../../utils/delay.js';
import { POLLING_INTERVAL } from '../../config/federated.config.js';

export const runTrainingLoop = async (clientId, clientData, config, callbacks) => {
    
    while (true) {

        const experimentStatus = await getExperimentStatus();

        if (experimentStatus.status === 'aggregating' || experimentStatus.status === 'initializing') {
            callbacks.onStatusChange('waiting');
            await delay(POLLING_INTERVAL);
            continue;
        }

        if (experimentStatus.status === 'failed') {
            throw new Error( experimentStatus.error || 'Experiment failed.');
        }

        if (experimentStatus.status === 'completed') {
            callbacks.onStatusChange?.('completed');
            callbacks.onRoundChange?.(experimentStatus.currentRound);
            return;
        }

        if (!['initialized', 'running'].includes(experimentStatus.status)) {
            callbacks.onStatusChange?.('error');
            return;            
        }

        const alreadySubmitted = experimentStatus.submittedClientIds.includes(clientId);
        if (alreadySubmitted) {
            callbacks.onStatusChange?.('waiting');
            await delay(POLLING_INTERVAL);
            continue;
        }

        const globalModel = await getGlobalModel();
        const { globalWeights, currentRound } = globalModel;

        if(currentRound !== experimentStatus.currentRound) {
            await delay(POLLING_INTERVAL);
            continue;
        }

        callbacks.onStatusChange?.('training');
        callbacks.onRoundChange?.(currentRound);


        const results = await trainLocalModel(globalWeights, clientData, config, callbacks.onEpochEnd);

    
        const update = {
            clientId,
            round: currentRound,
            numSamples: results.numSamples,
            weights: results.weights,          
            trainingDuration: results.trainingDuration,
            trainingHistory: results.trainingHistory,
            downloadBytes: globalModel.downloadBytes,
        }

        callbacks.onStatusChange?.('submitting');
        const response = await submitClientUpdate(update);

        if(response.status === 'completed'){
            callbacks.onStatusChange?.('completed');
            callbacks.onRoundChange?.(experimentStatus.currentRound);
            return;
        }
        
        callbacks.onStatusChange?.('waiting');

        await delay(POLLING_INTERVAL);

    }
}