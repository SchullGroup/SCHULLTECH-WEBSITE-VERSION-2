import React from 'react';
import AboutUs from './AboutUs';
import Approach from './Approach';
import CoreValues from './CoreValues';
import Footer from '../../components/Footer';
import Help from './Help';
import Team from './Team';

function About() {
  return (
    <>
      <AboutUs />
      <CoreValues />
      <Approach />
      <Team />
      <Help />
      <Footer />
    </>
  );
}

export default About;
