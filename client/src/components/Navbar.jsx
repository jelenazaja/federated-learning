import { NavLink } from "react-router-dom";

function Navbar() {

    return (
        <>
            <nav>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/dashboard">Dashboard</NavLink>
                <NavLink to="/experiments">Experiments</NavLink>
                <NavLink to="/client/0" target="_blank"> Client 0 </NavLink>
                <NavLink to="/client/1" target="_blank"> Client 1 </NavLink>
                <NavLink to="/client/2" target="_blank">  Client 2 </NavLink>
            </nav>        
        </>

    );
}

export default Navbar;