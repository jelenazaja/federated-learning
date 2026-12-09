import { useState, useRef } from "react";
import { initializeExperiment } from "../services/federatedApi.js";
import { useExperimentStatus } from "../hooks/useExperimentStatus.js";
import ExperimentForm from "../components/dashboard/ExperimentForm.jsx";
import ExperimentStatus from "../components/dashboard/ExperimentStatus.jsx";
import ClientLauncher from "../components/dashboard/ClientLauncher.jsx";
import GlobalMetrics from "../components/dashboard/GlobalMetrics.jsx";
import CommunicationMetrics from "../components/dashboard/CommunicationMetrics.jsx";

function DashboardPage() {

    const {
        experiment,
        loading,
        error
    } = useExperimentStatus();

    const [isInitializing, setIsInitializing] = useState(false);
    const [initializationError, setInitializationError] = useState(null);

    const busyRef = useRef(false);

    const handleInitializeExperiment = async (config) => {

        if (busyRef.current) {
            return;
        }
        busyRef.current = true;
    
        setIsInitializing(true);
        setInitializationError(null);

        try {

            await initializeExperiment(config);

        } catch (error) {

            setInitializationError(error.message);

        } finally {

            busyRef.current = false;
            setIsInitializing(false);
        }
    };

    const isExperimentActive = ["initializing", "running", "aggregating", "initialized"].includes(experiment?.status);

    return (
        <main>

            <h1>Federated Learning Dashboard</h1>

            <ExperimentForm onInitialize={handleInitializeExperiment}
                disabled={ loading || isInitializing || isExperimentActive }
            />

            {loading && (<p>Loading experiment...</p>)}
            {isInitializing && (<p>Initializing experiment...</p>)}

            <ExperimentStatus experiment={experiment} />

            {isExperimentActive &&
                experiment?.status !== "initializing" && (<ClientLauncher experiment={experiment} /> )
            }

            <GlobalMetrics experiment={experiment} />
            <CommunicationMetrics experiment={experiment} />

            {error && (<p role="alert">{error}</p>)}
            {initializationError && (<p role="alert">{initializationError}</p>)}

        </main>
    );
}

export default DashboardPage;