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
import Layout from './Layout/Layout';
import ScrollToTop from './ScrollToTop';
// import PMAAS from './Pages/Services/PMAAS';

function RouteWithLayout({ Layout, Component, ...rest }) {
  return (
    <Layout {...rest}>
      <Component {...rest} />
    </Layout>
  );
}

function App() {
  return (
    <>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route
            path="/"
            element={<RouteWithLayout Layout={Layout} Component={Home} />}
          />
          <Route
            path="/about"
            element={<RouteWithLayout Layout={Layout} Component={About} />}
          />
          <Route
            path="/contact"
            element={<RouteWithLayout Layout={Layout} Component={Contact} />}
          />
          <Route
            path="/services"
            element={<RouteWithLayout Layout={Layout} Component={Services} />}
          />
          <Route
            path="/software-development"
            element={
              <RouteWithLayout Layout={Layout} Component={SoftwareDev} />
            }
          />
          <Route
            path="/agile-transformation"
            element={<RouteWithLayout Layout={Layout} Component={AgileTrans} />}
          />
          <Route
            path="/data-analytics"
            element={<RouteWithLayout Layout={Layout} Component={BigData} />}
          />
          <Route
            path="/cloud-migration"
            element={
              <RouteWithLayout Layout={Layout} Component={CloudMigration} />
            }
          />
          <Route
            path="/devOps-automation"
            element={<RouteWithLayout Layout={Layout} Component={DevOps} />}
          />
          <Route
            path="/security-compliance"
            element={<RouteWithLayout Layout={Layout} Component={Security} />}
          />
          {/* <Route
            path="/pmaas"
            element={<RouteWithLayout Layout={Layout} Component={PMAAS} />}
          /> */}
          <Route
            path="/biko-beta"
            element={<RouteWithLayout Layout={Layout} Component={BikoBeta} />}
          />
          <Route
            path="/schull-io"
            element={<RouteWithLayout Layout={Layout} Component={SchullIO} />}
          />
          <Route
            path="/cloud-paddie"
            element={
              <RouteWithLayout Layout={Layout} Component={CloudPaddie} />
            }
          />
          <Route
            path="/banksla"
            element={<RouteWithLayout Layout={Layout} Component={BanksLa} />}
          />
        </Routes>
      </BrowserRouter>

      {/* <BrowserRouter>
        <Navbar />

        <Routes>
          <Route exact path="/" element={<Home />}></Route>

          <Route path="/about" element={<About />}></Route>

          <Route path="/contact" element={<Contact />}></Route>

          <Route path="/services" element={<Services />}></Route>

          <Route path="/software-development" element={<SoftwareDev />}></Route>

          <Route path="/agile-transformation" element={<AgileTrans />}></Route>

          <Route path="/data-analytics" element={<BigData />}></Route>

          <Route path="/cloud-migration" element={<CloudMigration />}></Route>

          <Route path="/devOps-automation" element={<DevOps />}></Route>

          <Route path="/security-compliance" element={<Security />}></Route>

          <Route path="/schull-io" element={<SchullIO />}></Route>

          <Route path="/cloud-paddie" element={<CloudPaddie />}></Route>

          <Route path="/biko-beta" element={<BikoBeta />}></Route>

          <Route path="/banksla" element={<BanksLa />}></Route>
        </Routes>

        <Footer />
      </BrowserRouter> */}
    </>
  );
}

export default App;
