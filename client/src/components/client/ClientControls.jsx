function ClientControls({ status, isRunning, onInitialize, onStartTraining }) {

    // Determine whether initialization is allowed
    const canInitialize = !isRunning && status !== "initializing" &&  status !== "training" && status !== "submitting";

    // Determine whether training is allowed
     const canStart = status === "ready" && !isRunning;

    return (
        <section>

            <h2>Client Controls</h2>

            <button onClick={onInitialize} disabled={!canInitialize} > Initialize Client </button>

            <button onClick={onStartTraining} disabled={!canStart} > Start Training </button>

        </section>
    );
}

export default ClientControls;