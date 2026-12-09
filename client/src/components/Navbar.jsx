import { NavLink } from "react-router-dom";

function Navbar() {

    return (
        <>
            <nav>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/dashboard">Dashboard</NavLink>
                <NavLink to="/experiments">Experiments</NavLink>
            </nav>        
        </>

    );
}

export default Navbar;