export const exportExperimentToJson = (experiment) => {

    if (!experiment || experiment.status !== "completed") {
        throw new Error("Experiment is not completed.");
    }

    const { scenario, totalRounds, localEpochs, learningRate, quantization, seed } = experiment.config;

    const json = JSON.stringify(experiment, null, 2);

    const blob = new Blob([json], {
        type: "application/json"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download =  `${scenario}-R${totalRounds}-E${localEpochs}-LR${learningRate}-${quantization}-S${seed}.json`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
};