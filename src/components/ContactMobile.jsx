import React from 'react';
import { Link } from 'react-router-dom';
import BG from '../assets/Group55.svg';
import { handleRefresh } from '../RefreshPage';

function ContactMobile() {
  return (
    <>
      <section className="md:hidden w-full px-4 my-12 bg-white py-4">
        <div className="max-w-[800px] mx-auto">
          <div className="flex flex-col justify-center  mx-auto items-center text-center">
            <h2 className="font-bold lg:text-3xl text-2xl text-[#03228F] pt-8">
              Need Help? Contact Us
            </h2>
            <p className="pt-4 md:w-[70%] text-[#01071DB2]">
              Interested in using a digital transformation strategy to improve
              your organization for maximum efficiency? Collaborate with us now.
            </p>

            <Link onClick={handleRefresh} to={'/contact'}>
              <button className="text-white bg-[#03228F] w-[140px] rounded-md text-sm  my-6  md:mx-0 py-3 ">
                Contact Us
              </button>
            </Link>
          </div>

          <div className="flex flex-row-reverse">
            <img src={BG} />
          </div>
        </div>
      </section>
    </>
  );
}

export default ContactMobile;
