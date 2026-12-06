import { API_URL } from '../config/api.config';

export const initializeExperiment = async (config) => {
    
    const response = await fetch(`${API_URL}/federated/initialize`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(config)
    });

    const data = await response.json();
    
    if (!response.ok) {
        throw new Error(data.error);
    }
    
    return data;
}

export const getGlobalModel = async () => {
    const response = await fetch(`${API_URL}/federated/global-model`);

    if (!response.ok) {
        throw new Error(data.error);
    }

    const responseBody = await response.text();
    const downloadBytes =  new TextEncoder().encode(responseBody).byteLength;
    const data = JSON.parse(responseBody);

    return {
        ...data,
        downloadBytes
    }
}

export const getExperimentStatus = async () => {
    const response = await fetch(`${API_URL}/federated/status`);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error);
    }

    return data;
}

export const submitClientUpdate = async (update) => {
    const response = await fetch(`${API_URL}/federated/client-update`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(update)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error);
    }

    return data;
}