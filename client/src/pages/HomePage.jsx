import ServerStatus from "../components/ServerStatus.jsx";
import "../styles/home.css";
import { Link } from "react-router-dom";

function HomePage() {
    
    return (
        <>  
            <main className="page-container home-page">

                <section className="hero">

                    <h1>Federated Learning in the Browser</h1>

                    <p>
                        An experimental web application for exploring
                        federated learning, distributed model training,
                        data heterogeneity and communication efficiency
                        using TensorFlow.js.
                    </p>

                   <Link to="/dashboard" className="button button-primary">
                        Start Experiment
                   </Link>

                </section>

            </main>
        
            <ServerStatus/>  
        </>
    );
}

export default HomePage;