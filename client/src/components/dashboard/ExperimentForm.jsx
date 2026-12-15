import { useState } from "react";
import { DEFAULT_EXPERIMENT_CONFIG } from "../../config/federated.config.js";

function ExperimentForm({ onInitialize, disabled }) {

    const [config, setConfig] = useState({ ...DEFAULT_EXPERIMENT_CONFIG });

    const handleChange = (event) => {

        const { name, value } = event.target;
        setConfig((prevConfig) => ({
            ...prevConfig,
            [name]: value
        }));

    };

    const handleSubmit = (event) => {

        event.preventDefault();

        const experimentConfig = {
            ...config,
            numberOfClients: Number(config.numberOfClients),
            totalRounds: Number(config.totalRounds),
            localEpochs: Number(config.localEpochs),
            batchSize: Number(config.batchSize),
            learningRate: Number(config.learningRate),
            seed: Number(config.seed),
            quantization: "none"
        }

        onInitialize(experimentConfig);
    };

    return (
        <form className="card experiment-form" onSubmit={handleSubmit}>

            <fieldset disabled={disabled}> 
                <div className="form-group">
                    <label htmlFor="scenario">Data distribution</label>
                    <select id="scenario" name="scenario" value={config.scenario} onChange={handleChange}>
                        <option value="iid">IID</option>
                        <option value="non-iid">Non-IID</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="numberOfClients">Number of Clients</label>
                    <p>Number of clients: {config.numberOfClients}</p>
                </div>

                <div className="form-group">
                    <label htmlFor="totalRounds">Communication Rounds</label>
                    <input type="number" id="totalRounds" name="totalRounds" min="1" max="50" step="1" value={config.totalRounds} onChange={handleChange} required />
                </div>

                <div className="form-group">
                    <label htmlFor="localEpochs">Local Epochs</label>
                    <input type="number" id="localEpochs" name="localEpochs" min="1" max="20" step="1" value={config.localEpochs} onChange={handleChange} required />
                </div>

                <div className="form-group">
                    <label htmlFor="batchSize">Batch Size</label>
                    <input type="number" id="batchSize" name="batchSize" min="1" max="512" step="1" value={config.batchSize} onChange={handleChange} required />
                </div>

                <div className="form-group">
                    <label htmlFor="learningRate">Learning Rate</label>
                    <input type="number" id="learningRate" name="learningRate" min="0.000001" max="1" step="any" value={config.learningRate} onChange={handleChange} required />
                </div>

                <div className="form-group">
                    <label htmlFor="seed">Seed</label>
                    <input type="number" id="seed" name="seed" min="0" max="4294967292" step="1" value={config.seed} onChange={handleChange} required />
                </div>

                <button className="button button-primary" type="submit" disabled={disabled}>Initialize Experiment</button>
            </fieldset>

        </form>
    );
}

export default ExperimentForm;