import React from 'react';
import Rectangle75 from '../../assets/Rectangle75.png';
import Rectangle61 from '../../assets/Rectangle61.svg';
import BookConsultation from '../../components/BookConsultation';

function Security() {
  return (
    <>
      <section className="py-8">
        <div
          className="hidden sm:block"
          style={{
            backgroundImage: `url(${Rectangle75})`,
            height: '450px',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            // width: '100%',
          }}
        ></div>

        <div className="sm:hidden mx-auto">
          <img className="mx-auto" src={Rectangle61} alt="schulltech" />
        </div>

        <div className="w-full max-w-[1280px] mx-auto py-16 px-4">
          <h2 className="md:text-center text-[#03228F] font-bold lg:text-3xl text-2xl md:pt-8">
            Security & Compliance
          </h2>
          <p className="text-[#373737] pt-4">
            Schull Tech is a technology solutions company focused on securing
            Information Technology and Physical assets for public and private
            (Federal, Defense, Finance, Energy, and Higher Education) clients.
            We specialize in Computer Network Defense, Information Assurance and
            Technical Surveillance Countermeasures. Our Management framework is
            applied to delivery of all our solutions and helps improve the
            efficiency, operational capacity and security of our client’s
            environment. Take a moment to discover how our solutions can help
            your organization achieve your mission.
          </p>
        </div>
        <div>
          <BookConsultation />
        </div>
      </section>
    </>
  );
}

export default Security;
