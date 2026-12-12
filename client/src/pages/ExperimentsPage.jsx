import { useExperimentStatus } from "../hooks/useExperimentStatus.js";

import GlobalAccuracyChart from "../components/charts/GlobalAccuracyChart.jsx";
import GlobalLossChart from "../components/charts/GlobalLossChart.jsx";
import CommunicationChart from "../components/charts/CommunicationChart.jsx";
import TrainingDurationChart from "../components/charts/TrainingDurationChart.jsx";

import { exportExperimentToJson } from "../utils/experimentExport.js";
import "../styles/experiments.css";

function ExperimentsPage() {

    const { experiment, loading, error } = useExperimentStatus();

    if (loading) {
        return <p>Loading experiment...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    if (!experiment || !experiment.initialEvaluation) {
        return <p>No experiment available.</p>;
    }

    return (
        <>
            <div>
                <header className="page-header experiments-header">

                    <div>
                        <h1>Experiment Results</h1>
                    </div>

                </header>
               
                <div className="charts-grid">

                    <GlobalAccuracyChart experiment={experiment} />

                    <GlobalLossChart experiment={experiment} />

                    <CommunicationChart experiment={experiment} />

                    <TrainingDurationChart experiment={experiment} />

                </div>

                    {experiment?.status === "completed" && (
                        <div className="button-group">
                            <button  className="button button-primary" onClick={() => exportExperimentToJson(experiment)}>
                                Export Results (JSON)
                            </button>
                        </div>
                    )}
            </div>        
        </>
    );
}

export default ExperimentsPage;