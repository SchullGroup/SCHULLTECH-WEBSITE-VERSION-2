import React from "react";
import CloudPaddieScreen from "../../assets/cloud-paddie-screen.svg";
import WebLaunchIcon from "../../assets/Vector1.svg";
import CloudVideo from "../../assets/cloudpaddie-homepage.png";
import HeroImg from "../../assets/cloud-paddie-hero-img.png";
import OverviewImg from "../../assets/cloud-paddie-project-overview.png";
import OverviewDesktopImg from "../../assets/overview-desktop-img.png";
import Screens from "../../assets/cloud-paddie-homepage-img.png";
import LinkOutIcon from "../../assets/link-out.svg";
import Cpimg from "../../assets/cp-img.png";
import ContactUs from "../../components/ContactMobile";

function CloudPaddie() {
  return (
    <>
      <section className="w-full py-16 text-[#373737]">
        <div className="w-fit mx-auto flex flex-col md:flex-row lg:items-center gap-[61px]">
          <div className="text-[#373737]">
            <h3 className="text-[24px] md:text-[64px] font-semibold">
              Cloud Paddie
            </h3>
            <p className="text-[14px] md:text-[24px]">Hiring Industry</p>
          </div>
          <img
            src={HeroImg}
            alt=""
            className="w-[344px] lg:w-[646px] mx-auto"
          />
        </div>
        <div className="px-[10px] md:flex items-center justify-evenly">
          <img
            src={OverviewDesktopImg}
            alt=""
            className="hidden lg:block max-w-[471px]"
          />
          <div className="max-w-[600px]">
            <div className="mt-[77px]">
              <h3 className="text-[24px] md:text-[32px] font-medium md:font-semibold lg:mb-2">
                Project Overview
              </h3>
              <p className="">
                Cloud Paddie is a web platform whose aim is to reduce the cloud
                Devops talent deficit in the market by providing a community
                that connects highly skilled cloud engineers to prospective
                clients. These cloud engineers take on cloud engineering
                projects for clients in sub-saharan countries and solve various
                business problems.
              </p>
              <img src={OverviewImg} alt="" className="mx-auto md:hidden" />
            </div>
            <div className="mt-[60px]">
              <h3 className="text-[24px] md:text-[32px] font-medium md:font-semibold  lg:mb-2">
                The Challenge
              </h3>
              <p className="">
                The tech labor market is experiencing a deficit caused by a
                supply that cannot keep up with the skyrocketing demand.
                Thousands of businesses were forced to embrace digitization
                during the pandemic. As a result, there simply aren't enough
                tech talents, particularly Cloud Devops talents, to fulfill the
                increasing need.
                <br />
                <br />
                Cloud Paddie is a web platform whose aim is to reduce the cloud
                Devops talent deficit in the market by providing a community
                that connects highly skilled cloud engineers to prospective
                clients. These cloud engineers take on cloud engineering
                projects for clients in sub-saharan countries and solve various
                business problems.
                <br />
                <br />
                Cloud Paddie serves as a job board where highly trained and
                certified cloud engineering alumni from our training pipeline
                (Schull.io) are placed for full time or contract based job
                opportunities.
              </p>
            </div>
          </div>
        </div>
        <div className="bg-[#0E8594] mt-[68px] px-[10px] py-[40px] lg:px-[79px] lg:pt-[66px] lg:pb-[135px]">
          <img src={Screens} alt="" className="w-full" />
        </div>
        <div className="">
          <a
            href="https://cloudpaddie.com"
            className="w-[180px] mx-auto my-[24px] px-[18px] py-[8px] flex justify-evenly bg-[#03228F] text-white rounded-[8px]"
          >
            Launch Website <img src={LinkOutIcon} alt="open in new tab" />
          </a>
        </div>
        <div className="mt-[68px] flex items-center justify-evenly">
          <div className="max-w-[546px] px-[10px]">
            <h3 className="text-[24px] lg:text-[32px] font-medium lg:font-semibold mb-[18px]">
              Targeted Audience
            </h3>
            <p className="mb-[68px]">
              Cloudpaddie bridges the gap between well trained certified Cloud
              Engineers, hiring clients and organizations within and outside
              sub-saharan Africa to supply qualified candidates to meet the high
              demand in today’s tech market.
            </p>
            <h3 className="text-[24px] lg:text-[32px] font-medium lg:font-semibold mb-[18px]">
              Solution
            </h3>
            <p className="">
              A web platform aimed at showcasing African Cloud based talents to
              the world. It bridges the gap between hirers and talents.
              <br />
              <br />A platform where cloud experts can skip recruitment queues
              and get straight to business with your very own talent/hiring
              agent. Also with a community access for everyone to join and
              interact with like minds.
            </p>
          </div>
          <img src={Cpimg} alt="" className="hidden lg:block max-h-[362px]" />
        </div>
        <ContactUs />
      </section>
    </>
  );
}

export default CloudPaddie;
