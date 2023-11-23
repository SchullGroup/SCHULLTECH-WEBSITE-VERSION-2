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
            Schull Technologies is a technology solutions company focused on
            securing Information Technology and Physical assets for public and
            private (Federal, Defense, Finance, Energy, and Higher Education)
            clients. We apply our management framework to the delivery of all
            our solutions. This framework improves our clients’ efficiency,
            operational capacity and security. At SchullTech, we safeguard our
            clients’ Information, technology and physical assets.
          </p>

          <div className="text-[#373737] pt-5">
            <p>Our specializations include:</p>

            <ul className="list-disc pt-4 px-7 md:px-10">
              <li>Computer Network Defense </li>
              <li>Information Assurance Technical</li>
              <li>Surveillance Counter measures</li>
            </ul>
          </div>

          <p className="text-[#373737] pt-5">
            Our management framework helps attain and implement information
            security standards no matter their industry. These standards are not
            limited to Cyber Essentials, or other industry specific standards.
            Realizing these standards help our clients meet the needs of their
            customers or suppliers. Our toolkit of IT governance, risk
            management and cyber security compliance ensures the protection of
            your business information and users . Take a moment to discover how
            our solutions can help your organization achieve your mission.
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
