import { useState, useRef } from "react";
import { initializeExperiment } from "../services/federatedApi.js";
import { useExperimentStatus } from "../hooks/useExperimentStatus.js";
import ExperimentForm from "../components/dashboard/ExperimentForm.jsx";
import ExperimentStatus from "../components/dashboard/ExperimentStatus.jsx";
import ClientLauncher from "../components/dashboard/ClientLauncher.jsx";
import GlobalMetrics from "../components/dashboard/GlobalMetrics.jsx";
import CommunicationMetrics from "../components/dashboard/CommunicationMetrics.jsx";

import "../styles/dashboard.css";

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
        <main className="page-container dashboard-page">

            <header className="page-header">
                <h1>Experiment Dashboard</h1>
                <p>
                    Configure and monitor federated learning
                    experiments.
                </p>
            </header>

            <div className="dashboard-grid">

                <div className="dashboard-configuration">

                    <ExperimentForm onInitialize={handleInitializeExperiment}
                        disabled={ loading || isInitializing || isExperimentActive }
                    />

                    {loading && (<p>Loading experiment...</p>)}
                    {isInitializing && (<p>Initializing experiment...</p>)}

                    {isExperimentActive &&
                        experiment?.status !== "initializing" && (<ClientLauncher experiment={experiment} /> )
                    }

                </div>

                <div className="dashboard-monitoring">
                
                    <ExperimentStatus experiment={experiment} />

                    <div className="dashboard-metrics-grid">
                        <GlobalMetrics experiment={experiment} />
                        <CommunicationMetrics experiment={experiment} />
                    </div>
                
                </div>

            </div>

            {error && (
                <div className="error-message" role="alert">
                    {error}
                </div>
            )}
            {initializationError && (<p role="alert">{initializationError}</p>)}

        </main>
    );
}

export default DashboardPage;