function ClientControls({ status, isRunning, onInitialize, onStartTraining }) {

    // Determine whether initialization is allowed
    const canInitialize = !isRunning && status !== "initializing" &&  status !== "training" && status !== "submitting";

    // Determine whether training is allowed
     const canStart = status === "ready" && !isRunning;

    return (
        <section className="card">

            <h2>Client Controls</h2>

            <div className="button-group-vertical">
                <button className="button button-primary" onClick={onInitialize} disabled={!canInitialize} > Initialize Client </button>
                <button className="button button-primary" onClick={onStartTraining} disabled={!canStart} > Start Training </button>
            </div>
            
        </section>
    );
}

export default ClientControls;