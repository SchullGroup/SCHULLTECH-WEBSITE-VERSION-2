import React from "react";
import Hero from "./Hero";
import NeedHelp from "./NeedHelp";
import OurProducts from "./OurProducts";
import OurServices from "./OurServices";
import WhoAreWe from "./WhoAreWe";
import ERP from "./ERP";

function Home() {
  return (
    <>
      <div className="overflow-x-hidden">
        <Hero />
        <OurServices />
        <ERP />
        <OurProducts />
        <WhoAreWe />
        <NeedHelp />
      </div>
    </>
  );
}

export default Home;
