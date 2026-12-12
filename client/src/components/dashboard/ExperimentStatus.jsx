function ExperimentStatus({ experiment }) {

    if (!experiment || experiment.status === "idle") {
        return <p>No active experiment.</p>;
    }

    const {
        status,
        config,
        currentRound,
        receivedUpdates,
        expectedUpdates
    } = experiment;

    const progress = (currentRound / config.totalRounds) * 100;

    return (
        <section className="card">

            <h2>Experiment Status</h2>

            <p> 
                <strong>Status:</strong>
                <span className={`status-badge status-${status}`}>
                {status}
            </span>
            </p>
            
            <p>
                <strong>Data distribution:</strong> {config.scenario.toUpperCase()}
            </p>

            <p>
                <strong>Communication round:</strong> {currentRound} / {config.totalRounds}
            </p>

            <p>
                <strong>Received client updates:</strong> {receivedUpdates} / {expectedUpdates}
            </p>

            <div>
                <label htmlFor="experiment-progress">Experiment progress:</label>
                <progress id="experiment-progress" value={progress} max={config.totalRounds}></progress>
                <span>{progress.toFixed(1)}% completed</span>
            </div>

        </section>
    );
}

export default ExperimentStatus;