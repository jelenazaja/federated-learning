import { bytesToMiB } from "../../../../shared/utils/communication.js";

function CommunicationMetrics({ experiment }) {

    if (!experiment?.communication) {
        return null;
    }

    const {
        uploadBytes,
        downloadBytes,
        totalBytes
    } = experiment.communication;

    const history = experiment.history ?? [];
    const lastRound = history.at(-1);
    const lastRoundCommunication = lastRound?.communication ?? null;

    return (
        <section className="card">

            <h2>Communication Costs</h2>

            <div className="metric-item">
                <p>Upload: {bytesToMiB(uploadBytes).toFixed(2)} MiB</p>
            </div>

            <div className="metric-item">
                <p>Download: {bytesToMiB(downloadBytes).toFixed(2)} MiB</p>
            </div>

            <div className="metric-item">
                <p>Total: {bytesToMiB(totalBytes).toFixed(2)} MiB</p>
            </div>

            {lastRoundCommunication && (
                <div>
                    <h3>Last round communication</h3>

                    <p>
                        Upload: { bytesToMiB(lastRoundCommunication.uploadBytes).toFixed(2) } MiB
                    </p>

                    <p>
                        Download: { bytesToMiB(lastRoundCommunication.downloadBytes).toFixed(2) } MiB
                    </p>

                    <p>
                        Total: { bytesToMiB(lastRoundCommunication.totalBytes).toFixed(2) } MiB
                    </p>
                </div>
            )}
        </section>
    );
}

export default CommunicationMetrics;