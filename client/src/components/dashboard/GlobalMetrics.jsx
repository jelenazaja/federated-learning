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
        <section className="card">

            <h2>Global Model Performance</h2>

            <div className="metric-item">
                <span className="metric-label"> Global accuracy </span>
                <span className="metric-value"> {(globalAccuracy * 100).toFixed(2)}% </span> 
            </div>

            <div className="metric-item">
                <span className="metric-label"> Global loss </span>
                <span className="metric-value"> {globalLoss.toFixed(4)} </span>
            </div>

            <div className="metric-item">
                <span className="metric-label"> Evaluation duration </span>
                <span className="metric-value"> {evaluationDuration.toFixed(2)} seconds </span>
            </div>

            <div className="metric-item">
                <span className="metric-label"> Initial accuracy </span>
                <span className="metric-value"> {(experiment.initialEvaluation.accuracy * 100).toFixed(2)}%  </span>
            </div>
            
        </section>
    );
}

export default GlobalMetrics;