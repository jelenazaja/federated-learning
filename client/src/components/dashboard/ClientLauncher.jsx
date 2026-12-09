import { useRef } from "react";

function ClientLauncher({ experiment }) {

    const clientWindows = useRef({});

    const openClient = (clientId) => {

        const existingWindow = clientWindows.current[clientId];

        if(existingWindow && !existingWindow.closed) {
            existingWindow.focus();
        } else {
            const newWindow = window.open(
                `/client/${clientId}`,
                `Client ${clientId}`     
            );
            clientWindows.current[clientId] = newWindow;
        }
    };

    const numberOfClients = experiment?.config?.numberOfClients ?? 0;
    const clientIds = Array.from( { length: numberOfClients }, (_, index) => index);

    return (
        <section>

            <h2>Federated Clients</h2>

            {clientIds.map((clientId) => (
                <button key={clientId} type="button" onClick={() => openClient(clientId + 1)}>
                    Open Client {clientId + 1}
                </button>
            ))}

        </section>
    );
}

export default ClientLauncher;