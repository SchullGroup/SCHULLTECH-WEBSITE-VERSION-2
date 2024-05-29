import React from "react";
import SchullScreen from "../../assets/schull-io-screen.png";
import Device1 from "../../assets/schullio-device-1.png";
import Device2 from "../../assets/schullio-device-2.png";
import WebLaunchIcon from "../../assets/Vector1.svg";
import SchullVideo from "../../assets/Group7201.png";
import ChallengeImg from "../../assets/the-challenge-img-schullio.png";
import LinkOutIcon from "../../assets/link-out.svg";
import MacbookScreen from "../../assets/schull-io-macbook-screen.png";
import ContactUs from "../../components/ContactMobile";

function SchullIO() {
  const solution = [
    "Seamless Course Delivery",
    "Comprehensive Learning Tools",
    "Flexible Content Management",
    "Assessment and Progress Tracking",
    "Engagement and Collaboration Features",
  ];
  return (
    <>
      <section className="w-full py-16 ">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:hidden">
            <div className="flex flex-col justify-center px-4  md:pl-32 ">
              <h2 className="md:text-4xl text-3xl font-bold ">Schull.io</h2>
              <p className="text-[#373737] text-lg font-semibold pt-2 ">
                Edu-Tech
              </p>
            </div>
            <div className="">
              <img className="lg:ml-20 " src={SchullScreen} alt="schull.io" />
            </div>
          </div>
          {/*  */}
          <div className="items-center justify-around hidden lg:flex">
            <div className="pl-4">
              <div className="flex flex-col justify-center mb-[141px] max-w-fit">
                <h1 className="text-[64px] font-bold ">Schull.io</h1>
                <p className="text-[#373737] text-[24px] font-semibold pt-2 ">
                  Edu-Tech
                </p>
              </div>
              <div className="hidden lg:block w-[583px]">
                <h2 className="text-[#373737] text-[32px] font-semibold mb-2">
                  Project Overview
                </h2>
                <p className="w-[583px] leading-6">
                  Schull LMS, powered by Schull.io, stands as a robust Learning
                  Management System meticulously crafted to revolutionize the
                  landscape of digital education. Tailored for educational
                  institutions, it serves as an all-encompassing platform aimed
                  at facilitating seamless online learning experiences,
                  fostering engagement, and empowering institutions to deliver,
                  manage, and elevate their digital learning environments.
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
                Schull LMS, powered by Schull.io, stands as a robust Learning
                Management System meticulously crafted to revolutionize the
                landscape of digital education. Tailored for educational
                institutions, it serves as an all-encompassing platform aimed at
                facilitating seamless online learning experiences, fostering
                engagement, and empowering institutions to deliver, manage, and
                elevate their digital learning environments.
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
                className="my-[38px] lg:my-0 lg:w-[496px]"
              />

              <div className="max-w-[671px]">
                <h3 className="text-[24px] font-medium mb-[8px]">
                  The Challenge
                </h3>
                <p className="">
                  The need for a comprehensive and effective online learning
                  platform is expanding, which is why Schull LMS—a strong
                  learning management system created through Schull.io—is
                  necessary. This platform responds to the growing need for
                  digital learning environments in order to address the changing
                  nature of education. The goal of  Schull.io Learning
                  Management System (LMS) is to enable smooth, interesting, and
                  productive online learning experiences in response to the
                  shortcomings of conventional educational institutions and the
                  growth of distant and online learning. It becomes apparent
                  that a user-friendly interface and a wide range of
                  functionality are essential.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#36255F] py-16">
          <div className="max-w-[900px] px-4 mx-auto">
            <img src={SchullVideo} alt="schull.io" />
          </div>
        </div>
        <div className="">
          <a
            href="https://schull.io"
            className="w-[180px] mx-auto my-[24px] px-[18px] py-[8px] flex justify-evenly bg-[#03228F] text-white rounded-[8px]"
          >
            Launch Website <img src={LinkOutIcon} alt="open in new tab" />
          </a>
        </div>
        <section className="lg:flex items-center max-w-[1280px] mx-auto">
          <div className="max-w-[1280px] px-4 mx-auto py-24 text-[#373737]">
            <h1 className="lg:text-3xl  text-[24px] font-semibold">
              Targeted Audience
            </h1>
            <p className="pt-4 mb-[72px] lg:mb-[37px] md:w-[65%] lg:w-full">
              The LMS will serve as a perfect training executor for schools,
              colleges and vocational training centers, Independent and
              Corporate Training Departments looking to implement or enhance
              their online education offerings.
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
          <img
            src={MacbookScreen}
            alt=""
            className="hidden lg:block max-h-[367px]"
          />
        </section>

        <ContactUs />
      </section>
    </>
  );
}

export default SchullIO;
