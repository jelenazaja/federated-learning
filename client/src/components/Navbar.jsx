import { NavLink } from "react-router-dom";

function Navbar() {

    return (
        <>
            <nav>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/dashboard">Dashboard</NavLink>
                <NavLink to="/experiments">Experiments</NavLink>
                <NavLink to="/client/1">Client 1</NavLink>
                <NavLink to="/client/2">Client 2</NavLink>
                <NavLink to="/client/3">Client 3</NavLink>
            </nav>        
        </>

    );
}

export default Navbar;