import React from 'react';
<<<<<<< HEAD
import Softwaredev from '../../assets/softwaredev.png';
import Rectangle57 from '../../assets/Rectangle57.svg';
=======
>>>>>>> d2040663f234deaf2028ae5b1818e3589455270f
import BookConsultation from '../../components/BookConsultation';
import SoftwareDevImg from '../../assets/softwaredev.png';
import Rectangle57 from '../../assets/Rectangle57.svg';

function SoftwareDev() { 
  return (
    <>
      <section className="py-8">
        <div
          className="hidden sm:block"
          style={{
<<<<<<< HEAD
            backgroundImage: `url(${Softwaredev})`,
=======
            backgroundImage: `url(${SoftwareDevImg})`,
>>>>>>> d2040663f234deaf2028ae5b1818e3589455270f
            height: '450px',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            // width: '100%',
          }}
        ></div>

        <div className="sm:hidden mx-auto">
          <img className="mx-auto" src={Rectangle57} alt="schulltech" />
        </div>

        <div className="w-full max-w-[1280px] mx-auto py-16 px-4">
          <h2 className="md:text-center text-[#03228F] font-bold lg:text-3xl text-2xl md:pt-8">
            Software Development & Integration Engineeering
          </h2>
          <p className="text-[#373737] pt-4">
            We assist organizations in determining, developing, and deploying
            the appropriate software, as well as developing market-facing
            applications for web and mobile using our proven agile approach to
            help organizations quickly respond to customer wants and needs while
            creating more relevant and stronger experiences.
            <br />
            <br />
            System integration can be challenging for organizations, and these
            difficulties might reduce their overall return on investment after
            installing new software. The function of system integration
            engineers is critical in today's Internet-connected world: more and
            more systems are being built to connect, both within the system
            under construction and to systems that have already been deployed.
            Lack of trust and willingness to share data with other companies,
            unwillingness to outsource various operations to a third party, lack
            of clear communication and responsibilities, partner disagreement on
            where functionality should reside, high cost of integration,
            difficulty finding good talent, data silos, and common API standards
            are some of these challenges. These obstacles "prevent or delay down
            business system integration within and among firms," according to
            the report. Building long-term system connections that can support
            business requirements requires clear communication and easier
            information flow.
            <br />
            <br />
            System integration efforts, on the other hand, can be extremely
            rewarding. Different types of integration offer the capacity to
            enable real-time data sharing for out-of-date, older systems. This
            can help with things like publisher-subscriber data distribution
            models, consolidated databases, event-driven architectures, reducing
            manual user data entry (which can also help with errors), refreshing
            or modernizing the application's front-end, and offloading querying
            and reporting from expensive operational systems to less expensive
            commodity systems (which can save costs, enable scalability, and
            free up processing power on the main operational system).
          </p>
        </div>
        <div>
          <BookConsultation />
        </div>
      </section>
    </>
  );
}

export default SoftwareDev;
