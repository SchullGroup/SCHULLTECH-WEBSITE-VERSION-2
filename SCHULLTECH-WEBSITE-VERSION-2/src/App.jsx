import React from 'react';
import 'tw-elements';
import './App.css';
import Navbar from './components/Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home/Home';
import About from './Pages/About/About';
import Contact from './Pages/Contact/Contact';
import Services from './Pages/Services/Services';
import Footer from './components/Footer';
import SoftwareDev from './Pages/SoftwareDevelopment/SoftwareDev';
import AgileTrans from './Pages/AgileTransformation/AgileTrans';
import BigData from './Pages/BigData/BigData';
import CloudMigration from './Pages/CloudMigration/CloudMigration';
import DevOps from './Pages/DevOps/DevOps';
import Security from './Pages/SecurityCompliance/Security';
import SchullIO from './Pages/CaseStudy/SchullIO';
import CloudPaddie from './Pages/CaseStudy/CloudPaddie';
import BikoBeta from './Pages/CaseStudy/BikoBeta';
import BanksLa from './Pages/CaseStudy/BanksLa';

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />}></Route>
        </Routes>
        <Routes>
          <Route path="/about" element={<About />}></Route>
        </Routes>
        <Routes>
          <Route path="/contact" element={<Contact />}></Route>
        </Routes>
        <Routes>
          <Route path="/services" element={<Services />}></Route>
        </Routes>
        <Routes>
          <Route path="/software-development" element={<SoftwareDev />}></Route>
        </Routes>
        <Routes>
          <Route path="/agile-transformation" element={<AgileTrans />}></Route>
        </Routes>
        <Routes>
          <Route path="/data-analytics" element={<BigData />}></Route>
        </Routes>
        <Routes>
          <Route path="/cloud-migration" element={<CloudMigration />}></Route>
        </Routes>
        <Routes>
          <Route path="/devOps-automation" element={<DevOps />}></Route>
        </Routes>
        <Routes>
          <Route path="/security-compliance" element={<Security />}></Route>
        </Routes>
        <Routes>
          <Route path="/schull-io" element={<SchullIO />}></Route>
        </Routes>
        <Routes>
          <Route path="/cloud-paddie" element={<CloudPaddie />}></Route>
        </Routes>
        <Routes>
          <Route path="/biko-beta" element={<BikoBeta />}></Route>
        </Routes>
        <Routes>
          <Route path="/banksla" element={<BanksLa />}></Route>
        </Routes>

        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
