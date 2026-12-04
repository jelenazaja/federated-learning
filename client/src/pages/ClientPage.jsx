import { useParams } from 'react-router-dom'
import { useState } from 'react'
import { useRef } from 'react'
import { getExperimentStatus, getGlobalModel, submitClientUpdate } from '../services/federatedApi.js';
import { prepareClientData, trainLocalModel} from '../ml/federated/localTraining.js';

function ClientPage() {
    const { clientId } = useParams();
    const id = Number(clientId);

    const [status, setStatus] = useState('idle');
    const [config, setConfig] = useState(null);
    const [numSamples, setNumSamples] = useState(0);
    const [currentRound, setCurrentRound] = useState(0);
    const [distribution, setDistribution] = useState(null);
    const [error, setError] = useState(null);
    const [currentEpoch, setCurrentEpoch] = useState(0);
    const [loss, setLoss] = useState(null);
    const [accuracy, setAccuracy] = useState(null);

    const clientDataRef = useRef(null);

    const initializeClient = async () => {

        try {
            setStatus('initializing');

            console.log(`Initializing client ${id}...`);

            const experiment = await getExperimentStatus();

            if(!['initialized', 'running'].includes(experiment.status)){
                throw new Error('Experiment is not initialized yet!');
            }

            const config = experiment.config;

            if(!Number.isInteger(id) || id < 0 || id >= config.numberOfClients){ //0 ILI 1?
                throw new Error('Invalid client ID');
            }

            const clientData = await prepareClientData(id, config);
            clientDataRef.current = clientData;
            
            setConfig(config);
            setNumSamples(clientData.numSamples);
            setCurrentRound(experiment.currentRound);
            setDistribution(clientData.distribution);
            setStatus('ready');

            console.log(`Client ${id} initialized successfully!`);
            
        } catch (error) {
            setError(error.message);
            setStatus('error');
        }

    }

    const onEpochEnd = (epoch, logs) => {
        setCurrentEpoch(epoch + 1);
        setLoss(logs.loss);
        setAccuracy(logs.acc ?? logs.accuracy);
    }

    const trainAndSubmit = async () => {
        try {

            if(!clientDataRef.current || !config){ 
                throw new Error('Client is not initialized!');
            }

            const globalModel = await getGlobalModel();
            const { globalWeights, currentRound: round } = globalModel;

            setCurrentRound(round);

            setStatus('training');

            const result = await trainLocalModel(globalWeights, clientDataRef.current, config, onEpochEnd);

            const update = {
                clientId: id,
                round: round,
                weights: result.weights,
                numSamples: result.numSamples,
                trainingTime: result.trainingTime,
                trainingHistory: result.trainingHistory

            }

            await submitClientUpdate(update);

            setStatus('submitted');


        } catch (error) {
            setError(error.message);
            setStatus('error');
        }
    }

    const checkNextRound = async () => {
        try {
            const experiment = await getExperimentStatus();
            if(experiment.status === 'completed') {
                setCurrentRound(experiment.currentRound);
                setStatus('completed');
                return;
            }
            if(experiment.currentRound > currentRound) {
                setCurrentRound(experiment.currentRound);
                setStatus('ready');
            }
        }
        catch (error) {
            setError(error.message);
            setStatus('error');
        }
    }

   return (
    <div>
        <h1>Client Page - Klijent {id}</h1>
        <p>Lokalno federirano treniranje</p>

        <h2>Client Status</h2>

        <p>Status: {status}</p>
        <p>Current round: {currentRound}</p>
        <p>Number of samples: {numSamples}</p>

        <h2>Actions</h2>

        <button
            onClick={initializeClient}
            disabled={!['idle', 'error'].includes(status)}
        >
            Initialize Client
        </button>

        <button
            onClick={trainAndSubmit}
            disabled={status !== 'ready'}
        >
            Train and Submit Update
        </button>

        <button
            onClick={checkNextRound}
            disabled={status !== 'submitted'}
        >
            Check for Next Round
        </button>

        {config && (
            <div>
                <h2>Experiment Configuration</h2>

                <p>Scenario: {config.scenario}</p>
                <p>Number of clients: {config.numberOfClients}</p>
                <p>Total rounds: {config.totalRounds}</p>
                <p>Local epochs: {config.localEpochs}</p>
                <p>Batch size: {config.batchSize}</p>
                <p>Learning rate: {config.learningRate}</p>
                <p>Seed: {config.seed}</p>
            </div>
        )}

        {distribution && (
            <div>
                <h2>Local Data Distribution</h2>

                <pre>
                    {JSON.stringify(distribution, null, 2)}
                </pre>
            </div>
        )}

        <h2>Training Progress</h2>

        <p>Epoch: {currentEpoch} / {config?.localEpochs ?? 0}</p>
        <p>Loss: {loss !== null ? loss.toFixed(4) : '-'}</p>
        <p>
            Accuracy: {
                accuracy !== null
                    ? `${(accuracy * 100).toFixed(2)}%`
                    : '-'
            }
        </p>

        {status === 'submitted' && (
            <p style={{ color: 'green' }}>
                Client update successfully submitted!
            </p>
        )}

        {error && (
            <p style={{ color: 'red' }}>
                Error: {error}
            </p>
        )}
    </div>
);
}

export default ClientPage;