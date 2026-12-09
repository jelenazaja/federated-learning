import { useParams } from 'react-router-dom'
import { useState } from 'react'
import { useRef } from 'react'
import { getExperimentStatus } from '../services/federatedApi.js';
import { prepareClientData } from '../ml/federated/localTraining.js';
import  { runTrainingLoop } from '../ml/federated/trainingLoop.js';

function ClientPage() {
    const { clientId } = useParams();
    const id = Number(clientId);

    const [status, setStatus] = useState('idle');
    const [config, setConfig] = useState(null);

    const [numSamples, setNumSamples] = useState(0);
    const [currentRound, setCurrentRound] = useState(0);
    const [distribution, setDistribution] = useState(null);

    const [error, setError] = useState(null);
    const [isRunning, setIsRunning] = useState(false);

    const [currentEpoch, setCurrentEpoch] = useState(0);
    const [loss, setLoss] = useState(null);
    const [accuracy, setAccuracy] = useState(null);
    
    const clientDataRef = useRef(null);
    const busyRef = useRef(null);

    const callbacks = {
        onStatusChange: (status) => {
            setStatus(status);
        },

        onRoundChange: (round) => {
            setCurrentRound(round);
            setCurrentEpoch(0);
            setLoss(null);
            setAccuracy(null);
        },

        onEpochEnd: (epoch, logs) => {
            setCurrentEpoch(epoch + 1);
            setLoss(logs.loss);
            setAccuracy(logs.acc ?? logs.accuracy);
        },

        onError: setError
    }

    const initializeClient = async () => {

        if(busyRef.current){
            return;
        }

        busyRef.current = true;

        try {
            setStatus('initializing');
            setError(null);

            console.log(`Initializing client ${id}...`);

            const experiment = await getExperimentStatus();

            if(!['initialized', 'running'].includes(experiment.status)){
                throw new Error('Experiment is not initialized yet!');
            }

            const config = experiment.config;

            if(!Number.isInteger(id) || id < 1 || id > config.numberOfClients){ 
                throw new Error('Invalid client ID');
            }

            const clientData = await prepareClientData(id - 1, config);

            clientDataRef.current?.xs.dispose();
            clientDataRef.current?.labels.dispose();
            clientDataRef.current = clientData;
            
            setConfig(config);
            setNumSamples(clientData.numSamples);
            setCurrentRound(experiment.currentRound);
            setDistribution(clientData.distribution);

            setCurrentEpoch(0);
            setLoss(null);
            setAccuracy(null);

            setStatus('ready');

            console.log(`Client ${id} initialized successfully!`);
            
        } catch (error) {
            
            setError(error.message);
            console.error(`Error initializing client ${id}:`, error);
            setStatus('error');
        } finally {
            busyRef.current = false;
        }

    }

    const startTraining = async () => {

        if(busyRef.current){
            return;
        }

        if(!clientDataRef.current || !config){
            setError('Client is not initialized!');
            setStatus('error');
            return;
        }

        busyRef.current = true;

        try {

             setIsRunning(true);
             setError(null);

             await runTrainingLoop(id - 1, clientDataRef.current, config, callbacks);

    
        } catch (error) {
            setError(error.message);
            setStatus('error');
        } finally {
            setIsRunning(false);
            busyRef.current = false;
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
        <p>Epoch: {currentEpoch}</p>
        <p>Loss: {loss}</p>
        <p>Accuracy: {accuracy}</p>

        {error && (
            <p style={{ color: "red" }}>
                Error: {error}
            </p>
        )}

        <h2>Actions</h2>

        <button onClick={initializeClient} disabled={isRunning || status === "initializing"}>
            Initialize Client
        </button>

        <button onClick={startTraining} disabled={isRunning || !["ready", "stopped"].includes(status)}>
            Start Training
        </button>
 
    </div>
);
}

export default ClientPage;