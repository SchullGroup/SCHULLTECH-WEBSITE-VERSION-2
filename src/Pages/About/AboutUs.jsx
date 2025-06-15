import React from "react";
import AboutUsImage from "../../assets/Rectangle53.png";
import MobileImage from "../../assets/Rectangle7x.png";
import LinkOutIcon from "../../assets/link-out.svg";

function AboutUs() {
  return (
    <>
      <section className="w-full px-4 py-20">
        <div className="max-w-[800px] mx-auto">
          <div className="flex flex-col justify-center  mx-auto  text-center">
            <h2 className="font-bold lg:text-4xl text-2xl text-[#373737]">
              About Us
            </h2>
            <p className="pt-8  text-[#01071DB2]">
              We pride ourselves in being the digital business transformation
              partner of choice, utilizing human-centered design and
              customer-focused approach to bring about the disruptive power of
              technology that will help our partners improve their operational
              effectiveness through digital transformation.
            </p>
            <div className="flex justify-center w-full">
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://drive.google.com/file/d/144OkevuhybBDzN-Tt5QMaxjYUItZ-zab/view?usp=sharing"
                className="w-fit mx-auto my-[24px] px-[18px] py-[8px] flex justify-evenly bg-[#03228F] text-white rounded-[8px] gap-2"
              >
                <p>View our Brochure</p>
                <img src={LinkOutIcon} alt="open in new tab" />
              </a>
            </div>
          </div>
        </div>
        <div className="max-w-[1100px] mx-auto pt-16 w-full item-center hidden sm:block">
          <img src={AboutUsImage} alt="schulltech" />
        </div>
        <div className="sm:hidden mx-auto pt-8">
          <img className="mx-auto" src={MobileImage} alt="schulltech" />
        </div>
      </section>
    </>
  );
}

export default AboutUs;
