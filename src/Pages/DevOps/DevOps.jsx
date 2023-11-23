import React from 'react';
import rectangle74 from '../../assets/Rectangle74.png';
import Rectangle60 from '../../assets/Rectangle60.svg';
import BookConsultation from '../../components/BookConsultation';

function DevOps() {
  return (
    <>
      <section className="py-8">
        <div
          className="hidden sm:block"
          style={{
            backgroundImage: `url(${rectangle74})`,
            height: '450px',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            // width: '100%',
          }}
        ></div>

        <div className="sm:hidden mx-auto">
          <img className="mx-auto" src={Rectangle60} alt="schulltech" />
        </div>

        <div className="w-full max-w-[1280px] mx-auto py-16 px-4">
          <h2 className="md:text-center text-[#03228F] font-bold lg:text-3xl text-2xl md:pt-8">
            DevOps & Automation
          </h2>
          <p className="text-[#373737] pt-4">
            It is impossible to overstate the importance of DevOps in software
            development. DevOps helps to plan the architecture for deployment of
            any product, making it accessible to the target audience. It's an
            ongoing process that continuously deploys new features and updates
            to keep the system aligned with a business roadmap.
            <br />
            <br />
            DevOps is a practice that every product should follow. It brings
            both developers and operations together to form a smaller and active
            product development cycle. The SchullTech team is specialized in
            setting up such architecture. It is capable of setting up automated
            test acceptance and a proper CI/ CD process. We can help you create
            a proper deployment architecture, be it cloud or on prem. Setup
            automated continuous delivery and deployment cycle.
          </p>

          <div className="text-[#373737] pt-5">
            <p>
              At SchullTech, our data scientists are highly experienced and can
              set up various tools like:
            </p>

            <ul className="list-disc pt-4 px-7 md:px-10">
              <li>Single sign-on</li>
              <li>LDAP authenticationl</li>
              <li>Jenkins</li>
              <li>Docker </li>
              <li>Kubernetes </li>
              <li>Gradle</li>
              <li>Gradle</li>
              <li>AWS</li>
            </ul>
          </div>

          <p className="text-[#373737] pt-5">
            Deployment is one of the parameters of a successful product. We can
            help you create the proper deployment architecture, be it cloud or
            on prem. Setup automated continuous delivery and deployment cycle.
          </p>
        </div>

        <div>
          <BookConsultation />
        </div>
      </section>
    </>
  );
}

export default DevOps;
