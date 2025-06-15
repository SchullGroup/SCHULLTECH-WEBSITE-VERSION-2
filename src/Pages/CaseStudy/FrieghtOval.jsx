import React from "react";
import SchullScreen from "../../assets/schull-io-screen.png";
import Device1 from "../../assets/freight-screen1.png";
import Device2 from "../../assets/freight-screen2.png";
import frieght from "../../assets/freight.png";
import ChallengeImg from "../../assets/the-challenge-img-schullio.png";
import LinkOutIcon from "../../assets/link-out.svg";
import ContactUs from "../../components/ContactMobile";
import approvehr1 from "../../assets/approvehr.png";
// import MacbookScreen from "../../assets/schull-io-macbook-screen.png";
// import WebLaunchIcon from "../../assets/Vector1.svg";

function FrieghtOval() {
  const solution = [
    "FreightOval solves key logistics challenges through real-time tracking, automated documentation, and ERP-powered workflows. It streamlines communication, improves accuracy, and offers data-driven insights to optimize delivery performance and reduce costs. With seamless 3PL integration, FreightOval empowers logistics teams to work more efficiently and collaborativel",
  ];
  return (
    <>
      <section className="w-full py-16 ">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:hidden">
            <div className="flex flex-col justify-center px-4  md:pl-32 ">
              <h2 className="md:text-4xl text-3xl font-bold ">FreightOval</h2>
              <p className="text-[#373737] text-lg font-semibold pt-2 ">
                Logistic Management System
              </p>
            </div>
            <div className="h-[400px] mt-5 w-full relative">
              <img
                src={Device1}
                alt=""
                className="absolute top-0 w-full z-10"
              />
              <img
                src={Device2}
                alt=""
                className="absolute bottom-0 right-1/2 translate-x-1/2 w-[255px]"
              />
            </div>
          </div>
          {/*  */}
          <div className="items-center justify-around hidden lg:flex">
            <div className="pl-4">
              <div className="flex flex-col justify-center mb-[141px] max-w-fit">
                <h1 className="text-[64px] font-bold ">FreightOval</h1>
                <p className="text-[#373737] text-[24px] font-semibold pt-2 ">
                  Logistic Management System
                </p>
              </div>
              <div className="hidden lg:block w-[583px]">
                <h2 className="text-[#373737] text-[32px] font-semibold mb-2">
                  Project Overview
                </h2>
                <p className="w-[583px] leading-6">
                  FreightOval is an intelligent logistics management platform
                  built to transform how freight, trade, and delivery operations
                  are managed. By integrating cutting-edge ERP architecture with
                  features like real-time shipment tracking, automated
                  documentation, and insightful data analytics, FreightOval
                  offers a powerful and scalable solution for logistics
                  companies, freight forwarders, and trade agencies. It is
                  designed to eliminate operational blind spots, enhance
                  coordination, and drive efficiency across the entire logistics
                  value chain.
                </p>
              </div>
            </div>
            <div className="h-[640px] w-[700px] relative">
              <img
                src={Device1}
                alt=""
                className="absolute top-0 w-[691px] z-10"
              />
              <img
                src={Device2}
                alt=""
                className="absolute bottom-0 right-0 w-[455px]"
              />
            </div>
          </div>

          <div className="py-24 px-4">
            <div className="flex flex-col justify-center lg:hidden">
              <h1 className="text-[#373737] lg:text-3xl  text-2xl font-medium">
                Project Overview
              </h1>
            </div>
            <div className="col-span-2 max-w-[583px] text-[#373737] pt-4 lg:hidden">
              <p>
                FreightOval is an intelligent logistics management platform
                built to transform how freight, trade, and delivery operations
                are managed. By integrating cutting-edge ERP architecture with
                features like real-time shipment tracking, automated
                documentation, and insightful data analytics, FreightOval offers
                a powerful and scalable solution for logistics companies,
                freight forwarders, and trade agencies. It is designed to
                eliminate operational blind spots, enhance coordination, and
                drive efficiency across the entire logistics value chain.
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
            <div className="flex flex-col gap-x-[43px] justify-between max-w-[1250px] mx-auto lg:flex-row">
              <img
                src={ChallengeImg}
                alt=""
                className="my-[38px] lg:my-0 lg:w-[496px] rounded-xl"
              />

              <div className="max-w-[671px]">
                <h3 className="text-[24px] font-medium mb-[8px]">
                  The Challenge
                </h3>
                <p className="">
                  The logistics and freight industry is plagued by fragmented
                  operations, outdated manual processes, and lack of end-to-end
                  visibility. Coordinating between multiple
                  stakeholders—carriers, shippers, customs, and
                  warehousing—often leads to delays, errors, miscommunication,
                  and increased operational costs. Additionally, the absence of
                  real-time data and automation tools hinders informed
                  decision-making and process optimization.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#3577F1] lg:py-28 py-7">
          <div className="max-w-[669px] px-4 mx-auto">
            <img
              src={frieght}
              className="w-full h-full object-contain"
              alt="approvehr"
            />
          </div>
        </div>
        <div className="">
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="http://approvehr-frontend-preprod.s3-website.eu-west-2.amazonaws.com/"
            className="w-[180px] mx-auto my-[24px] px-[18px] py-[8px] flex justify-evenly bg-[#03228F] text-white rounded-[8px]"
          >
            Launch Website <img src={LinkOutIcon} alt="open in new tab" />
          </a>
        </div>
        <section className="lg:flex gap-10 items-center max-w-[1280px] mx-auto">
          <div className="lg:w-1/2 px-4 mx-auto py-24 text-[#373737]">
            <h1 className="lg:text-3xl  text-[24px] font-semibold">
              Targeted Audience
            </h1>
            <p className="pt-4 mb-[72px] lg:mb-[37px] md:w-[65%] lg:w-full">
              FreightOval is built for logistics and freight companies, freight
              forwarders, and third-party logistics (3PL) providers seeking
              smarter operations. It also serves import/export agencies, supply
              chain managers, customs brokers, and warehousing partners who need
              better visibility, coordination, and control across logistics
              activities.
            </p>

            <h3 className="text-[24px] lg:text-[32px] lg:mb-[18px] font-semibold">
              Solution
            </h3>
            <ul className="list-disc list-inside">
              {solution.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="hidden lg:block max-h-[367px] w-1/2">
            <img src={Device2} alt="" className="w-full h-full" />
          </div>
        </section>

        <ContactUs />
      </section>
    </>
  );
}

export default FrieghtOval;
