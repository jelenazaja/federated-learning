function GlobalMetrics({ experiment }) {

    if (!experiment?.initialEvaluation) {
        return null;
    }

    const history = experiment.history ?? [];

    const lastRound = history.at(-1);

    const globalAccuracy = lastRound?.globalAccuracy ?? experiment.initialEvaluation.accuracy;
    const globalLoss = lastRound?.globalLoss ?? experiment.initialEvaluation.loss;
    const evaluationDuration = lastRound?.evaluationDuration ?? experiment.initialEvaluation.evaluationDuration;

    return (
        <section>

            <h2>Global Model Performance</h2>

            <div>
                <p> Global accuracy: {(globalAccuracy * 100).toFixed(2)}%</p>
            </div>

            <div>
                <p> Global loss: {globalLoss.toFixed(4)}</p>
            </div>

            <div>
                <p> Evaluation duration: {evaluationDuration.toFixed(2)} seconds</p>
            </div>

            <div>
                <p> Initial accuracy: {(experiment.initialEvaluation.accuracy * 100).toFixed(2)}%</p>
            </div>

        </section>
    );
}

export default GlobalMetrics;