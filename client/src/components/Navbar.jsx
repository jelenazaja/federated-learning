import { NavLink } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {

    return (
        <>
              <header className="navbar">
                
                <div className="navbar-brand">
                    Federated Learning
                </div>

                <nav className="navbar-links">
                    <NavLink to="/">Home</NavLink>
                    <NavLink to="/dashboard">Dashboard</NavLink>
                    <NavLink to="/experiments">Experiments</NavLink>
                </nav> 
              </header>                
        </>

    );
}

export default Navbar;