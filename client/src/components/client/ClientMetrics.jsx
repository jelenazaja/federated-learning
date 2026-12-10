function ClientMetrics({ loss, accuracy, currentEpoch }) {

    return (
        <section>

            <h2>Local Model Performance</h2>

            {/* Local training accuracy */}
            <p>
                Local accuracy: { accuracy !== null  ? `${(accuracy * 100).toFixed(2)}%` : "-" }
            </p>

            {/* Local training loss */}
            <p>
                Local loss: { loss !== null ? loss.toFixed(4) : "-" }
            </p>

            {/* Last completed epoch */}
            <p>
                <strong>Last completed epoch:</strong> {currentEpoch}
            </p>

        </section>
    );
}

export default ClientMetrics;