const STATUS_MESSAGES = {
    idle: "Waiting for initialization",
    initializing: "Preparing local dataset",
    ready: "Ready for training",
    training: "Training local model",
    submitting: "Uploading local model",
    submitted: "Local update submitted",
    waiting: "Waiting for global aggregation",
    completed: "Federated training completed",
    failed: "Training failed"
};

function ClientTrainingProgress({ status, config, currentRound, currentEpoch }) {

    if (!config) {
        return null;
    }

    const roundNumber = Math.min(currentRound + 1, config.totalRounds); 
    const roundProgress = (currentRound / config.totalRounds) * 100;

    const epochProgress = (currentEpoch / config.epochsPerRound) * 100;

    return (
        <section className="card">

            <h2>Training Progress</h2>

            <p>
                <strong>Training status:</strong> 
                {STATUS_MESSAGES[status] ?? status}
            </p>

            <p>
                Completed rounds: {currentRound} / {config.totalRounds}
            </p>

            <progress value={currentRound} max={config.totalRounds} />

            <p>
                Local epoch: {currentEpoch} / {config.localEpochs}
            </p>

            <progress value={currentEpoch} max={config.localEpochs} />

        </section>
    );
}

export default ClientTrainingProgress;