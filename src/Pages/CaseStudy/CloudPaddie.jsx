import React from 'react';
import CloudPaddieScreen from '../../assets/cloud-paddie-screen.svg';
import WebLaunchIcon from '../../assets/Vector1.svg';
import CloudVideo from '../../assets/cloudpaddie-homepage.png';
import ContactUs from '../../components/ContactMobile';

function CloudPaddie() {
  return (
    <>
      <section className="w-full py-16 ">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid md:grid-cols-3">
            <div className="flex flex-col justify-center px-4  md:pl-32 ">
              <h1 className="text-[#6698FF] md:text-4xl text-3xl font-bold ">
                Cloud Paddie
              </h1>
              <p className="text-[#373737] text-lg font-semibold pt-2 ">
                Cloud Community
              </p>
            </div>
            <div className="col-span-2">
              <img
                className="lg:ml-20 "
                src={CloudPaddieScreen}
                alt="shull.io"
              />
            </div>
          </div>

          <div className="py-24 grid md:grid-cols-3 px-4">
            <div className="flex flex-col justify-center">
              <h1 className="text-[#373737] lg:text-3xl  text-2xl font-bold">
                The Challenge
              </h1>
            </div>
            <div className="col-span-2 text-[#373737] pt-4">
              <p>
                The tech labor market is experiencing a deficit caused by a
                supply that cannot keep up with the skyrocketing demand.
                Thousands of businesses were forced to embrace digitization
                during the pandemic. As a result, there simply aren't enough
                tech talents, particularly Cloud Devops talents, to fulfill the
                increasing need.
              </p>
              <br />
              <p>
                Cloud Paddie is a web platform whose aim is to reduce the cloud
                Devops talent deficit in the market by providing a community
                that connects highly skilled cloud engineers to prospective
                clients. These cloud engineers take on cloud engineering
                projects for clients in sub-saharan countries and solve various
                business problems.
              </p>
              <br />
              <p>
                Cloud Paddie serves as a job board where highly trained and
                certified cloud engineering alumni from our training pipeline
                (Schull.io) are placed for full time or contract based job
                opportunities.
              </p>
              {/* <br />
              <br />
              <a
                className="inline-flex items-center font-semibold"
                href="https://schulltech.com/Case-study-our-client"
                target="_blank"
              >
                <p>Launch website</p>
                <img className="pl-2" src={WebLaunchIcon} alt="schull.io" />
              </a> */}
            </div>
          </div>
        </div>

        <div className="bg-[#6698FF] py-16">
          <div className="max-w-[900px] px-4 mx-auto">
            <img src={CloudVideo} alt="schull.io" />
          </div>
        </div>

        <div className="max-w-[1280px] px-4 mx-auto py-24">
          <h1 className="text-[#747171] lg:text-3xl  text-2xl font-bold">
            Targeted Audience
          </h1>
          <p className="pt-4 text-[#747171] md:w-[65%]">
            Cloudpaddie bridges the gap between well trained certified Cloud
            Engineers, hiring clients and organizations within and outside
            sub-saharan Africa to supply qualified candidates to meet the high
            demand in today’s tech market .
          </p>
        </div>
        <ContactUs />
      </section>
    </>
  );
}

export default CloudPaddie;
