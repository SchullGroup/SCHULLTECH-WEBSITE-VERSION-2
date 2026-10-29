import "tw-elements";
import "./App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig } from "framer-motion";
import Home from "./Pages/Home/Home";
import About from "./Pages/About/About";
import Contact from "./Pages/Contact/Contact";
import Services from "./Pages/Services/Services";
import SoftwareDev from "./Pages/SoftwareDevelopment/SoftwareDev";
import AgileTrans from "./Pages/AgileTransformation/AgileTrans";
import BigData from "./Pages/BigData/BigData";
import CloudComputing from "./Pages/CloudComputing/CloudComputing";
import DevOps from "./Pages/DevOps/DevOps";
import Security from "./Pages/SecurityCompliance/Security";
import SchullIO from "./Pages/CaseStudy/SchullIO";
import CloudPaddie from "./Pages/CaseStudy/CloudPaddie";
import Biko from "./Pages/CaseStudy/Biko";
import BanksLa from "./Pages/CaseStudy/BanksLa";
import Layout from "./Layout/Layout";
import ScrollToTop from "./ScrollToTop";
import SmoothScroll from "./components/SmoothScroll";
import SnitchIT from "./Pages/CaseStudy/SnitchIT";
import Khunu from "./Pages/CaseStudy/Khunu";
import Prepsity from "./Pages/CaseStudy/Prepsity";
import GeansEdge from "./Pages/CaseStudy/GeansEdge";
import Zohbo from "./Pages/CaseStudy/Zohbo";
import BlueEconomy from "./Pages/CaseStudy/BlueEconomy";
import CarbonAfrique from "./Pages/CaseStudy/CarbonAfrique";
import Projects from "./Pages/Projects/Index";
import PageWrapper from "./components/PageWrapper";
import ApproveHR from "./Pages/CaseStudy/ApproveHR";
import FrieghtOval from "./Pages/CaseStudy/FrieghtOval";
// import Career from './Pages/Career/Career';
// import PMAAS from './Pages/Services/PMAAS';

function RouteWithLayout({ Layout, Component, ...rest }) {
  return (
    <Layout {...rest}>
      <PageWrapper>
        <Component {...rest} />
      </PageWrapper>
    </Layout>
  );
}

function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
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
          path="/projects"
          element={<RouteWithLayout Layout={Layout} Component={Projects} />}
        />
        <Route
          path="/software-development"
          element={<RouteWithLayout Layout={Layout} Component={SoftwareDev} />}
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
          path="/cloud-solutions"
          element={
            <RouteWithLayout Layout={Layout} Component={CloudComputing} />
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
          path="/biko"
          element={<RouteWithLayout Layout={Layout} Component={Biko} />}
        />
        <Route
          path="/schull-io"
          element={<RouteWithLayout Layout={Layout} Component={SchullIO} />}
        />
        <Route
          path="/cloud-paddie"
          element={<RouteWithLayout Layout={Layout} Component={CloudPaddie} />}
        />
        <Route
          path="/banksla"
          element={<RouteWithLayout Layout={Layout} Component={BanksLa} />}
        />
        <Route
          path="/snitchit"
          element={<RouteWithLayout Layout={Layout} Component={SnitchIT} />}
        />
        <Route
          path="/kuhnu"
          element={<RouteWithLayout Layout={Layout} Component={Khunu} />}
        />
        <Route
          path="/prepsity"
          element={<RouteWithLayout Layout={Layout} Component={Prepsity} />}
        />
        <Route
          path="/geans-edge"
          element={<RouteWithLayout Layout={Layout} Component={GeansEdge} />}
        />
        <Route
          path="/zohbo"
          element={<RouteWithLayout Layout={Layout} Component={Zohbo} />}
        />
        <Route
          path="/blue-economy"
          element={<RouteWithLayout Layout={Layout} Component={BlueEconomy} />}
        />
        <Route
          path="/carbon-afrique"
          element={
            <RouteWithLayout Layout={Layout} Component={CarbonAfrique} />
          }
        />
        <Route
          path="/approvehr"
          element={<RouteWithLayout Layout={Layout} Component={ApproveHR} />}
        />
        <Route
          path="/freightoval"
          element={<RouteWithLayout Layout={Layout} Component={FrieghtOval} />}
        />
        {/* <Route
            path="/career"
            element={<RouteWithLayout Layout={Layout} Component={Career} />}
          /> */}
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <div className="font-inter overflow-x-clip">
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <SmoothScroll />
          <ScrollToTop />
          <AppRoutes />
        </BrowserRouter>
      </MotionConfig>
    </div>
  );
}

export default App;
