export const getJsonSize = (data) => {
    const jsonString = JSON.stringify(data);
    const encoder = new TextEncoder();
    const encodedData = encoder.encode(jsonString);
    return encodedData.length;
}

export const bytesToKiB = (bytes) => {
    return bytes / 1024;
}

export const bytesToMiB = (bytes) => {
    return bytes / (1024 * 1024);
} 

export const calculateRoundCommunication = (clientUpdates) => {

    const uploadBytes = clientUpdates.reduce((sum, update) => sum + update.uploadBytes, 0);
    const downloadBytes = clientUpdates.reduce((sum, update) => sum + update.downloadBytes, 0);

    return {
        uploadBytes,
        downloadBytes,
        totalBytes: uploadBytes + downloadBytes,
    };
}