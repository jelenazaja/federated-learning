import { bytesToMiB } from "../../../shared/utils/communication.js";

export const prepareGlobalMetrics = (experiment) => {

    if (!experiment?.initialEvaluation) {
        return [];
    }

    const initialRound = {
        round: 0,
        accuracy: experiment.initialEvaluation.accuracy * 100,
        loss: experiment.initialEvaluation.loss
    };

    const rounds = experiment.history.map(round => ({
        round: round.round,
        accuracy: round.globalAccuracy * 100,
        loss: round.globalLoss
    }));

    return [initialRound, ...rounds];
};

export const prepareCommunicationMetrics = (experiment) => {

    if(!experiment?.history) {
        return [];
    }

    let cumulativeBytes = 0;

    return experiment.history.map(round => {

        const { uploadBytes, downloadBytes, totalBytes } = round.communication;

        const upload = bytesToMiB(uploadBytes);
        const download = bytesToMiB(downloadBytes);
        const total = bytesToMiB(totalBytes);

        cumulativeBytes += totalBytes;

        return {
            round: round.round,
            upload,
            download,
            total,
            cumulativeMiB: bytesToMiB(cumulativeBytes)
        };
    });

};

export const prepareTrainingMetrics = (experiment) => {

    if (!experiment?.history?.length) {
        return [];
    }

    return experiment.history.map(round => ({

        round: round.round,

        averageTrainingDuration: round.averageTrainingDuration,
        evaluationDuration: round.evaluationDuration

    }));

};