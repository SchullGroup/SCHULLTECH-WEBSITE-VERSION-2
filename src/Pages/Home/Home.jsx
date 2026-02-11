import React from "react";
import Hero from "./Hero";
import NeedHelp from "./NeedHelp";
import OurProducts from "./OurProducts";
import OurServices from "./OurServices";
import WhoAreWe from "./WhoAreWe";
import ERP from "./ERP";
import Clients from "./Clients";
import PopUp from "../../components/PopUp";

function Home() {
  return (
    <>
      <div className="overflow-x-hidden">
        <Hero />
        <OurServices />
        <Clients />
        {/* <ERP /> */}
        <OurProducts />
        <WhoAreWe />
        <NeedHelp />
        {/* <PopUp /> */}
      </div>
    </>
  );
}

export default Home;
