import React from 'react';
import rectangle71 from '../../assets/Rectangle71.png';
import Rectangle56 from '../../assets/Rectangle56.svg';
import BookConsultation from '../../components/BookConsultation';

function AgileTrans() {
  return (
    <>
      <section className="py-8">
        <div
          className="hidden sm:block"
          style={{
            backgroundImage: `url(${rectangle71})`,
            height: '450px',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
          }}
        ></div>

        {/* MOBILE IMAGE */}
        <div className="sm:hidden mx-auto">
          <img className="mx-auto" src={Rectangle56} alt="schulltech" />
        </div>

        <div className="w-full max-w-[1280px] mx-auto py-16 px-4">
          <h2 className="md:text-center text-[#03228F] font-bold lg:text-3xl text-2xl md:pt-8">
            Agile Transformation
          </h2>
          <p className="text-[#373737] pt-4">
            Agile transformation empowers organizations to be more reactive, do
            more with less. and better serve the interests of their customers.
            To do it well, an agile transformation requires significant support,
            resources, and time. Additionally, it needs the commitment to stick
            it out when things get bumpy. This is where Schulltech comes in.
            Organizations undergoing this transformation are likely to adopt
            agile, Scrum, Lean, and other methodologies. However, agile
            transformation is much more than simply altering the way software is
            developed.
            <br />
            <br />
            Instead, this is a total organizational makeover that goes well
            beyond product creation. The goal is to revitalize the company by
            fostering a culture of creativity and innovation, empowering people,
            and eliminating redundant layers of administration. The agile
            transformation process, like any large effort, begins with the
            construction of a leadership team, the formulation of objectives,
            and the creation of a roadmap. Periodic reviews of progress against
            the plan, as well as any necessary revisions, are critical to
            keeping the project on schedule while remaining reasonable.
            <br />
            <br />
            To make the most of an organization's agile transition, employees
            will require ongoing mentoring and professional development. Because
            most employees are unfamiliar with these principles and best
            practices, investing in training and mentorship is critical to
            achieving company-wide acceptance. This includes training managers
            on how to evaluate and reward people in this new paradigm, as well
            as empowering individuals to work autonomously and solve problems on
            their own.
          </p>
        </div>
        <div>
          <BookConsultation />
        </div>
      </section>
    </>
  );
}

export default AgileTrans;
