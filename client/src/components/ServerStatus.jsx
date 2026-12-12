import { useEffect, useState } from "react";
import { getHealth } from "../services/healthApi.js";

function ServerStatus() {
    const [health, setHealth] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const checkHealth = async () => {
            try {
                const response = await getHealth();
                setHealth(response);
            } catch(error) {
                setError(error);
            } finally {
                setLoading(false);
            }
        }

        checkHealth();

    }, [])

    if(loading) {
        return <p>Provjera statusa servera...</p>;
    }

    if(error) {
        return <p>Server nije dostupan - {error.message}</p>;
    }

    return(
        <>  
        <section className="card">
            <div>
                <h1>Status servera</h1>
                <p>Status: {health.status}</p>
                <p>Service: {health.service}</p>
            </div>
        </section>
        </>
    );
}

export default ServerStatus;