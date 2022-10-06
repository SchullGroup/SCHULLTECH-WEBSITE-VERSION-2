import React from 'react';
import rectangle72 from '../../assets/rectangle72.png';
import Rectangle58 from '../../assets/Rectangle58.svg';
import BookConsultation from '../../components/BookConsultation';

function CloudMigration() {
  return (
    <>
      <section className="py-8">
        <div className='hidden sm:block'
          style={{
            backgroundImage: `url(${rectangle72})`,
            height: '450px',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            width: '100%',
          }}
        ></div>

        <div className='sm:hidden mx-auto'>
          <img className='mx-auto' src={Rectangle58} alt="schulltech" />
        </div>

        <div className="w-full max-w-[1280px] mx-auto py-16 px-4">
          <h2 className="md:text-center text-[#03228F] font-bold lg:text-3xl text-2xl md:pt-8">
            Cloud Migration
          </h2>
          <p className="text-[#373737] pt-4">
            We help organizations bring applications to market faster through
            the cloud and reduce risk with consistent, secure and reliable
            deployments through automation and self-service. We help build,
            support and deploy across multi-cloud and existing IT platforms to
            maximize return on investment. In comparison to hosting on a local
            server, the cloud gives enterprises more freedom.
            <br />
            <br />
            Furthermore, if you require additional bandwidth, a cloud-based
            service may provide it immediately rather than requiring a complex
            (and costly) upgrade to your IT infrastructure. Businesses may avoid
            the upfront expenses and complexity of establishing and maintaining
            their own IT infrastructure by paying just for what they need, when
            they need it, thanks to cloud computing. Cloud computing services
            today include everything from basic storage, networking, and
            processing power to natural language processing and artificial
            intelligence, as well as common office applications. Software
            vendors are increasingly delivering their applications as services
            through the internet rather than as separate goods as they aim to
            transition to a subscription model, and cloud computing is becoming
            the default option for many apps.
            <br />
            <br />
            Cloud computing can be divided into several components, each
            concentrating on a distinct aspect of the technological stack and a
            particular use case. Infrastructure as a Service (IaaS), Platform as
            a Service (PaaS), Software as a Service (SaaS).
          </p>
        </div>
        <div>
          <BookConsultation />
        </div>
      </section>
    </>
  );
}

export default CloudMigration;
