import { useParams } from 'react-router-dom'

function ClientPage() {
    const CLIENT_ID = Number(useParams()); 

    return (
        <>
            <div>
                <h1> Client page - Klijent {CLIENT_ID} </h1>
                <p> lokalno treniranje klijenata </p>
            </div>
        </>
    );
}

export default ClientPage;