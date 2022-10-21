import React from 'react';
import { Link } from 'react-router-dom';
import HelpBG from '../../assets/HelpBg.png';
import ContactUs from '../../components/ContactMobile';
import { handleRefresh } from '../../RefreshPage';

function NeedHelp() {
  return (
    <>
      <section
        className="hidden md:block w-full px-4 my-24 "
        style={{
          backgroundImage: `url(${HelpBG})`,
          // height: '320px',
          width: '100%',
        }}
      >
        <div className="max-w-[800px] mx-auto">
          <div className="flex flex-col justify-center  mx-auto items-center text-center py-16">
            <h2 className="font-bold lg:text-3xl text-2xl text-[#03228F] pt-8">
              Need Help? Contact Us
            </h2>
            <p className="pt-8 md:w-[70%] text-[#01071DB2]">
              Interested in using a digital transformation strategy to improve
              your organization for maximum efficiency? Collaborate with us now.
            </p>

            <Link onClick={handleRefresh} to={'/contact'}>
              <button className="text-white bg-[#03228F] w-[140px] rounded-md text-sm  my-8  md:mx-0 py-3 ">
                Contact Us
              </button>
            </Link>
          </div>
        </div>
      </section>
      <ContactUs />
    </>
  );
}

export default NeedHelp;
