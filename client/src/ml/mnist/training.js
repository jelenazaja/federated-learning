import { BATCH_SIZE, LOCAL_EPOCHS } from "../../../../shared/config/training.config.js"


export const trainModel =  async (model, xs, labels, options = {}) => {

    const {
        epochs = LOCAL_EPOCHS,
        batchSize = BATCH_SIZE,
        onEpochEnd
    } = options;

    const history = await model.fit(xs, labels, {
        epochs: epochs,
        batchSize: batchSize,
        shuffle: true,
        callbacks: {
            onEpochEnd: async (epoch, logs) => {
                console.log("Epoch: ", epoch + 1);
                console.log("Loss: ", logs.loss);
                console.log("Accuracy: ", logs.acc ?? logs.accuracy);

                if(onEpochEnd){
                    await onEpochEnd(epoch, logs);
                }
            }
        }
    });

    return history.history;
}