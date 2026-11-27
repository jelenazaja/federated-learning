import { API_URL } from '../config/api.config.js'

export const getHealth = async() => {
    try {
        const response = await fetch(`${API_URL}/health`);
        if(!response.ok){
            throw new Error(`HTTP error: ${response.status}`);
        }
        return await response.json();
    } catch (error){
        console.error(error);
        throw error;
    } 
};