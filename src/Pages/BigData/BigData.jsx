import React from 'react';
import rectangle73 from '../../assets/Rectangle73.png';
import Rectangle59 from '../../assets/Rectangle59.svg';
import BookConsultation from '../../components/BookConsultation';

function BigData() {
  return (
    <>
      <section className="py-8">
        <div className='hidden sm:block'
          style={{
            backgroundImage: `url(${rectangle73})`,
            height: '450px',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            // width: '100%',
          }}
        ></div>

        <div className='sm:hidden mx-auto'>
          <img className='mx-auto' src={Rectangle59} alt="schulltech" />
        </div>


        <div className="w-full max-w-[1280px] mx-auto py-16 px-4">
          <h2 className="md:text-center text-[#03228F] font-bold lg:text-3xl text-2xl md:pt-8">
            Big Data & Analytics
          </h2>
          <p className="text-[#373737] pt-4">
            We assist enterprises and their leadership in achieving enterprise
            agile transformation and maturity through the use of Devops,
            security, and analytics. We also use creative technology to help
            firms evolve to meet client expectations and empower staff to be
            more productive and efficient.
            <br />
            <br />
            Our experienced and cross-functional team helps businesses manage
            the difficult transition from outdated systems and ways of working
            to platforms and solutions that enable rapid and high-quality
            adaption. When collecting data for intelligence purposes, businesses
            and organizations look for a variety of sources that include
            business performance metrics, data mining of consumers and users,
            and other descriptive sources.
            <br />
            <br />
            Companies can also use internal data to assess their own operations
            or staff in order to make better decisions in the future. Data
            intelligence is concerned with data that will be used in future
            activities such as investing. Business intelligence, on the other
            hand, is the act of comprehending a business process and the data
            that goes along with it. Business intelligence is arranging data
            rather than simply gathering it in order to make it valuable and
            applicable to a company's operations. Data intelligence
            professionals concentrate on five main components to achieve this:
            descriptive, prescriptive, diagnostic, decisive, and predictive
            data. Understanding data, revealing alternate answers, addressing
            challenges, and identifying future patterns are all part of data
            intelligence disciplines.
          </p>
        </div>
        <div>
          <BookConsultation />
        </div>
      </section>
    </>
  );
}

export default BigData;
