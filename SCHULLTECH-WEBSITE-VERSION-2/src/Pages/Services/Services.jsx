import React from 'react';
import AgileTrans from './AgileTrans';
import BigData from './BigData';
import BookConsultation from '../../components/BookConsultation';
import CloudMigration from './CloudMigration';
import DevOps from './DevOps';
import PMAAS from './PMAAS';
import Security from './Security';
import SoftwareDev from './SoftwareDev';

function Services() {
  return (
    <>
      <SoftwareDev />
      <AgileTrans />
      <BigData />
      <CloudMigration />
      <DevOps />
      <Security />
      <PMAAS />
      <BookConsultation />
    </>
  );
}

export default Services;
