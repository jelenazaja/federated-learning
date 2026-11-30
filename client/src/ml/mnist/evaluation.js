import { BATCH_SIZE } from "../../../../shared/config/training.config.js"

export const evaluateModel = async (model, xs, labels) => {

    const [lossTensor, accuracyTensor] = model.evaluate(xs, labels, { batchSize: BATCH_SIZE });

    const loss = (await lossTensor.data())[0];
    const accuracy = (await accuracyTensor.data())[0];

    lossTensor.dispose();
    accuracyTensor.dispose();

    return {
        loss,
        accuracy
    };
}