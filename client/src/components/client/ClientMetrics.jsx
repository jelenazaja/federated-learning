function ClientMetrics({ loss, accuracy, currentEpoch }) {

    return (
        <section className="card">

            <h2>Local Model Performance</h2>

            <p>
                Local accuracy: { accuracy !== null  ? `${(accuracy * 100).toFixed(2)}%` : "-" }
            </p>

            <p>
                Local loss: { loss !== null ? loss.toFixed(4) : "-" }
            </p>

            <p>
                <strong>Last completed epoch:</strong> {currentEpoch}
            </p>

        </section>
    );
}

export default ClientMetrics;