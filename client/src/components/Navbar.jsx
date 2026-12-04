import { NavLink } from "react-router-dom";
import { useRef } from "react";

function Navbar() {

    const clientWindows = useRef({});

    const openClient = (clientId) => {
        const existingWindow = clientWindows.current[clientId];
        if (existingWindow && !existingWindow.closed) {
            existingWindow.focus();
        } else {
            const newWindow = window.open(`/client/${clientId}`, `client${clientId}`);
            clientWindows.current[clientId] = newWindow;
        }
    }

    return (
        <>
            <nav>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/dashboard">Dashboard</NavLink>
                <NavLink to="/experiments">Experiments</NavLink>
                <button onClick={() => openClient(1)}> Client 1 </button>
                <button onClick={() => openClient(2)}> Client 2 </button>
                <button onClick={() => openClient(3)}> Client 3 </button>
            </nav>        
        </>

    );
}

export default Navbar;