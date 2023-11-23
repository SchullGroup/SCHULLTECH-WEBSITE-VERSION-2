import React from 'react';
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
            backgroundImage: `url(${SoftwareDevImg})`,
            height: '450px',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
          }}
        ></div>

        {/* MOBILE IMAGE */}
        <div className="sm:hidden mx-auto">
          <img className="mx-auto" src={Rectangle57} alt="schulltech" />
        </div>

        <div className="w-full max-w-[1280px] mx-auto py-16 px-4">
          <h2 className="md:text-center text-[#03228F] font-bold lg:text-3xl text-2xl md:pt-8">
            Software Development & Integration Engineeering
          </h2>
          <p className="text-[#373737] pt-4">
            Software development is more than just a buzzword. It’s the
            transformation of the monotony of manual labor into effortless
            automated processes. Software makes computing tasks painless and
            hassle-free. Major human errors become a relic of the past while
            daily tasks become smooth, fast and accurate. At Schull
            Technologies, we help our clients to select, develop and deploy the
            appropriate software/products. We quickly respond to customers’
            wants and needs by developing web and mobile market-facing
            applications. Our proven agile approach helps organizations quickly
            respond to their demands.
            <br />
            <br />
            System integration can be challenging for organizations; after
            installing new software, these difficulties may decrease their
            overall return on investment. Integration engineers are undoubtedly
            crucial in today's Internet-connected world. As more systems are
            built to connect, most organizations will encounter the following
            challenges.
          </p>

          <ul className="text-[#373737] pt-4 list-disc px-7 md:px-10">
            <li>
              Lack of trust and willingness to share data with other companies
            </li>
            <li>
              Unwillingness to outsource various operations to a third party
            </li>
            <li>Lack of clear communication and responsibilities</li>
            <li>Partner disagreement on functionality</li>
            <li>High cost of integration</li>
            <li>Difficulty finding good talent</li>
            <li>Data silos, and common API standards</li>
          </ul>

          <p className="text-[#373737] pt-6">
            These obstacles prevent or delay business system integration within
            and among firms. Cultivating effective communication is necessary
            when constructing long-term system connections that can support
            business requirements. Alternately, system integration efforts can
            be extremely rewarding. Diversifying integration types enables
            real-time data sharing for older, dated systems. This is
            particularly helpful for publisher-subscriber data distribution
            models, consolidated databases, and event-driven architectures .
            Implementing integration engineering services can:
          </p>

          <ul className="text-[#373737] pt-4 list-disc px-7 md:px-10">
            <li>Mitigate errors </li>
            <li>Be cost-effective</li>
            <li>Enable scalability</li>
            <li>Reduce manual user data entry</li>
            <li>Free up processing power on the main operational system.</li>
            <li>
              Offload queries and reports (from costly operational systems to
              less expensive commodity systems).
            </li>
          </ul>
        </div>

        <div>
          <BookConsultation />
        </div>
      </section>
    </>
  );
}

export default SoftwareDev;
