import React from 'react';
import rectangle73 from '../../assets/Rectangle73.png';
import Rectangle59 from '../../assets/Rectangle59.svg';
import BookConsultation from '../../components/BookConsultation';

function BigData() {
  return (
    <>
      <section className="py-8">
        <div
          className="hidden sm:block"
          style={{
            backgroundImage: `url(${rectangle73})`,
            height: '450px',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            // width: '100%',
          }}
        ></div>

        <div className="sm:hidden mx-auto">
          <img className="mx-auto" src={Rectangle59} alt="schulltech" />
        </div>

        <div className="w-full max-w-[1280px] mx-auto py-16 px-4">
          <h2 className="md:text-center text-[#03228F] font-bold lg:text-3xl text-2xl md:pt-8">
            Big Data & Analytics
          </h2>
          <p className="text-[#373737] pt-4">
            Overwhelmed by decision fatigue? We won’t let this slow your
            business down. Our renowned toolkit of big data analytics and
            visualization has helped companies evolve to meet and surpass client
            expectations. You won’t feel isolated as our experienced,
            cross-functional team will guide your business through the difficult
            transition to the newest platforms and solutions. With our aid, your
            company will experience a rapid transformation into a progressive,
            tech-savvy company with ample room for growth.
            <br />
            <br />
            We help enterprise companies to make better decisions on time by
            helping them in big data analytics and visualization. Our
            experienced and cross-functional team uses creative technology to
            help companies evolve and empower staff to be more productive and
            efficient. With solutions that enable rapid and high-quality
            adaption; we help futuristic companies to grow faster and make fewer
            mistakes.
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
