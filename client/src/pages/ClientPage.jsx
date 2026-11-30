import { useParams } from 'react-router-dom'

function ClientPage() {
    const CLIENT_ID = Number(); 
    const { id } = useParams();
    const client_id = id ? Number(id) : CLIENT_ID;

    return (
        <>
            <div>
                <h1> Client page - Klijent {client_id} </h1>
                <p> lokalno treniranje klijenata </p>
            </div>
        </>
    );
}

export default ClientPage;