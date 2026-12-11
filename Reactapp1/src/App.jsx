import { Route, Routes } from "react-router";
import Banner from "./Components/Banner";
import Dashboard from "./Components/Dashboard";
import Login from "./Components/Login";
import Nav from "./Components/Nav";
import Registration from "./Components/Registration";
import Services from "./Components/Services";
import Signup from "./Components/Signup";
import "./App.css";

function App() {
  return (
    <>
      <Nav />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Banner />} />
          <Route path="/services" element={<Services />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/register" element={<Registration />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
