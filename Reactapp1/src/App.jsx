import './App.css'
import Car from './Components/Car'
import Nav from './Components/Nav'
import Banner from './Components/Banner'
import Services from './Components/Services'
import Signup from './Components/Signup'
import Login from './Components/Login'
import { Routes, Route } from 'react-router'
import Dashboard from './Components/Dashboard';
import Registration from './Components/Registration';

function App() {
  return (
    <>
      <Nav />

      <Routes>
        <Route path="/" element={<Banner />} />
        <Route path="/services" element={<Services />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/register" element={<Registration />} />
      </Routes>

      <Car />
    </>
  )
}

export default App