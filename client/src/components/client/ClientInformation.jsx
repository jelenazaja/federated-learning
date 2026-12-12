function ClientInformation({ clientId, config, numSamples, status }) {

    return (
        <section className="card">

            <h2>Client Information</h2>

            <p>
                <strong>Client ID:</strong> {clientId}
            </p>

            <p>
                <strong>Status:</strong> {status}
            </p>

            <p>
                <strong>Data distribution:</strong> { config?.scenario?.toUpperCase() ?? "--"}
            </p>

            <p>
                <strong>Number of local samples:</strong> {numSamples}
            </p>

            <p>
                <strong>Local epochs:</strong> {config?.localEpochs ?? "--"}
            </p>

            <p>
                <strong>Batch size:</strong> {config?.batchSize ?? "--"}
            </p>

            <p>
                <strong>Learning rate:</strong> {config?.learningRate ?? "--"}
            </p>

        </section>
    );
}

export default ClientInformation;