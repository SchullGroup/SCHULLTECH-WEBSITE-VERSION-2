import React from "react";
import SchullScreen from "../../assets/schull-io-screen.png";
import Device1 from "../../assets/approve-mini1.png";
import Device2 from "../../assets/approve-mini2.png";
import approvehr from "../../assets/approve-landing.png";
import ChallengeImg from "../../assets/the-challenge-img-schullio.png";
import LinkOutIcon from "../../assets/link-out.svg";
import ContactUs from "../../components/ContactMobile";
import approvehr1 from "../../assets/approvehr.png";
// import MacbookScreen from "../../assets/schull-io-macbook-screen.png";
// import WebLaunchIcon from "../../assets/Vector1.svg";

function ApproveHR() {
  const solution = [
    "ApproveHR solves key HR challenges by providing an all-in-one platform that automates essential processes, minimizes administrative burden, and uses AI to enhance performance management, employee learning, and engagement. It enables organizations to align employee activities with strategic objectives, monitor and improve performance proactively, deliver personalized development plans, and streamline HR service delivery. This leads to increased productivity, higher employee satisfaction, and more agile organizational operations.",
  ];
  return (
    <>
      <section className="w-full py-16 ">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:hidden">
            <div className="flex flex-col justify-center px-4  md:pl-32 ">
              <h2 className="md:text-4xl text-3xl font-bold ">ApproveHR</h2>
              <p className="text-[#373737] text-lg font-semibold pt-2 ">
                Hr Management System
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
                <h1 className="text-[64px] font-bold ">ApproveHR</h1>
                <p className="text-[#373737] text-[24px] font-semibold pt-2 ">
                  Hr Management System
                </p>
              </div>
              <div className="hidden lg:block w-[583px]">
                <h2 className="text-[#373737] text-[32px] font-semibold mb-2">
                  Project Overview
                </h2>
                <p className="w-[583px] leading-6">
                  ApproveHR is an AI-powered Human Resource Management System
                  designed to help organizations manage the entire employee
                  lifecycle more efficiently. From hiring and onboarding to
                  performance management, payroll, learning, and offboarding,
                  the platform integrates intelligent automation, real-time
                  analytics, and a user-centric interface to transform
                  traditional HR operations into a strategic, data-driven
                  function.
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
                ApproveHR is an AI-powered Human Resource Management System
                designed to help organizations manage the entire employee
                lifecycle more efficiently. From hiring and onboarding to
                performance management, payroll, learning, and offboarding, the
                platform integrates intelligent automation, real-time analytics,
                and a user-centric interface to transform traditional HR
                operations into a strategic, data-driven function.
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
                  Many organizations continue to rely on fragmented, manual, or
                  outdated HR tools that limit visibility, slow down
                  decision-making, and reduce workforce engagement. These
                  systems often fail to align individual performance with
                  business goals, offer minimal support for continuous learning,
                  and lack real-time insight capabilities. As companies expand,
                  these inefficiencies increase, leading to higher talent
                  attrition, operational delays, and a growing disconnect
                  between HR activities and strategic business
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#293791] py-16">
          <div className="max-w-[669px] px-4 mx-auto">
            <img
              src={approvehr}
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
              ApproveHR is tailored for small to mid-sized enterprises, as well
              as progressive government and enterprise organizations looking to
              modernize their HR operations. The platform is especially valuable
              to HR professionals, department heads, and business leaders who
              require automation, centralized systems, and actionable insights
              to drive workforce performance and growth.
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
          <div className="hidden lg:block max-h-[367px] w-1/2 shadow-lg rounded-lg overflow-hidden">
            <img src={approvehr1} alt="" className="w-full h-full" />
          </div>
        </section>

        <ContactUs />
      </section>
    </>
  );
}

export default ApproveHR;
