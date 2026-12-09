import { useState, useEffect } from "react";
import { getExperimentStatus } from "../services/federatedApi.js";
import { POLLING_INTERVAL } from "../config/federated.config.js";

export const useExperimentStatus = () => {

    const [experiment, setExperiment] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {

        let active = true;
        let timeoutId;

        const fetchStatus = async () => {

            try {

                
                const status = await getExperimentStatus();
                if(active) {
                    setExperiment(status);
                    setError(null);
                }

            } catch (error) {

                if(active) {
                    setError(error.message);
                }

            } finally {

                if(active) {
                    setLoading(false);
                    timeoutId = setTimeout(fetchStatus, POLLING_INTERVAL);
                }

            }
        };

        fetchStatus();

        return () => {

            active = false;
            clearTimeout(timeoutId);
        };

    }, []);

    return {
        experiment,
        loading,
        error
    };
};