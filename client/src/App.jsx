import ClientPage from './pages/ClientPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import ExperimentsPage from './pages/ExperimentsPage.jsx'
import HomePage from './pages/HomePage.jsx'
import Navbar from './components/Navbar.jsx'
import { Route, Routes } from 'react-router-dom'


function App() {

  return (
    <>
      <Navbar/>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/client/:clientId" element={<ClientPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/experiments" element={<ExperimentsPage />} />
      </Routes>
    </>
  );
}

export default App;