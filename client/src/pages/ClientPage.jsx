import { useParams } from 'react-router-dom'
import "../styles/client.css";

import { useClientTraining } from  "../hooks/useClientTraining.js";
import ClientInformation from  "../components/client/ClientInformation.jsx";
import ClientDataDistribution from  "../components/client/ClientDataDistribution.jsx";
import ClientTrainingProgress from "../components/client/ClientTrainingProgress.jsx";
import ClientMetrics from  "../components/client/ClientMetrics.jsx";
import ClientControls from "../components/client/ClientControls.jsx";

import "../styles/client.css";

function ClientPage() {
    const { clientId } = useParams();
    const id = Number(clientId);

    const {
            status,
            config,
            numSamples,
            currentRound,
            distribution,
            currentEpoch,
            loss,
            accuracy,
            error,
            isRunning,
            initializeClient,
            startTraining
        } = useClientTraining(id);



   return (
     <main className="page-container client-page">

             <header className="page-header">
                <h1>Federated Client {id}</h1>
            </header>

            <div className="client-grid">

                <ClientInformation
                    clientId={id}
                    config={config}
                    numSamples={numSamples}
                    status={status}
                />

                <ClientControls
                    status={status}
                    isRunning={isRunning}
                    onInitialize={initializeClient}
                    onStartTraining={startTraining}
                />


                <ClientTrainingProgress
                    status={status}
                    config={config}
                    currentRound={currentRound}
                    currentEpoch={currentEpoch}
                />

                <ClientMetrics
                    loss={loss}
                    accuracy={accuracy}
                    currentEpoch={currentEpoch}
                />

            </div>

             <ClientDataDistribution
                    distribution={distribution}
                />

            {error && (
                <div className="error-message" role="alert">
                    {error}
                </div>
            )}

        </main>
    );
}

export default ClientPage;