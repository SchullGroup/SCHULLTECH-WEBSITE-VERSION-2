import React from 'react';
import Footer from '../../components/Footer';
import Hero from './Hero';
import NeedHelp from './NeedHelp';
import OurProducts from './OurProducts';
import OurServices from './OurServices';
import WhoAreWe from './WhoAreWe';

function Home() {
  return (
    <>
      <Hero />
      <OurServices />
      <OurProducts />
      <WhoAreWe />
      <NeedHelp />
      <Footer />
    </>
  );
}

export default Home;
