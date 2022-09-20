import React from 'react';
import HeroImage from '../../assets/HeroImage.png';
import AWS from '../../assets/AWS.png';
import Azure from '../../assets/Azure.png';
import GCP from '../../assets/GCP.png';
import Salesforce from '../../assets/Salesforce.png';
import Oracle from '../../assets/Oracle.png';
import HPE from '../../assets/HPE.png';

function Hero() {
  return (
    <section className="py-8 w-full  px-4">
      {/* sample dropdown */}
      <div class="flex justify-center">
  <div>
    <div class="dropdown relative">
      <button
        class="
          dropdown-toggle
          px-6
          py-2.5
          bg-blue-600
          text-white
          font-medium
          text-xs
          leading-tight
          uppercase
          rounded
          shadow-md
          hover:bg-blue-700 hover:shadow-lg
          focus:bg-blue-700 focus:shadow-lg focus:outline-none focus:ring-0
          active:bg-blue-800 active:shadow-lg active:text-white
          transition
          duration-150
          ease-in-out
          flex
          items-center
          whitespace-nowrap
        "
        type="button"
        id="dropdownMenuButton1"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        Dropdown button
        <svg
          aria-hidden="true"
          focusable="false"
          data-prefix="fas"
          data-icon="caret-down"
          class="w-2 ml-2"
          role="img"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 320 512"
        >
          <path
            fill="currentColor"
            d="M31.3 192h257.3c17.8 0 26.7 21.5 14.1 34.1L174.1 354.8c-7.8 7.8-20.5 7.8-28.3 0L17.2 226.1C4.6 213.5 13.5 192 31.3 192z"
          ></path>
        </svg>
      </button>
      <ul
        class="
          dropdown-menu
          min-w-max
          absolute
          hidden
          bg-white
          text-base
          z-50
          float-left
          py-2
          list-none
          text-left
          rounded-lg
          shadow-lg
          mt-1
          hidden
          m-0
          bg-clip-padding
          border-none
        "
        aria-labelledby="dropdownMenuButton1"
      >
        <li>
          <a
            class="
              dropdown-item
              text-sm
              py-2
              px-4
              font-normal
              block
              w-full
              whitespace-nowrap
              bg-transparent
              text-gray-700
              hover:bg-gray-100
            "
            href="#"
            >Action</a
          >
        </li>
        <li>
          <a
            class="
              dropdown-item
              text-sm
              py-2
              px-4
              font-normal
              block
              w-full
              whitespace-nowrap
              bg-transparent
              text-gray-700
              hover:bg-gray-100
            "
            href="#"
            >Another action</a
          >
        </li>
        <li>
          <a
            class="
              dropdown-item
              text-sm
              py-2
              px-4
              font-normal
              block
              w-full
              whitespace-nowrap
              bg-transparent
              text-gray-700
              hover:bg-gray-100
            "
            href="#"
            >Something else here</a
          >
        </li>
      </ul>
    </div>
  </div>
</div>






        {/* sample dropdown */}




      <div className="max-w-[1280px] mx-auto grid md:grid-cols-2 ">
        <div className="flex flex-col justify-center">
          <h1 className="text-[#333333] lg:text-6xl md:text-5xl sm:text-4xl text-3xl font-bold">
            <span className="text-[#373737]">We are your</span>{' '}
            <span className="text-[#03228F]">Digital Transformation</span>{' '}
            <br /> <span className="text-[#373737]">Partner</span>
          </h1>
          <p className="text-[#747171] lg:text-xl pt-3 lg:pt-5 ">
            We combine digital expertise with a deep understanding of how
            industries operate to enable meaningful transformation and business
            process modernization.
          </p>
        </div>
        <div className="lg:ml-20 sm:ml-16">
          <img src={HeroImage} alt="" />
        </div>
      </div>

      <div className="hidden max-w-[1000px]  mx-auto lg:flex justify-between pt-16">
        <img className="w-[115px] h-[66px] self-center" src={AWS} alt="" />
        <img className="w-[65px] h-[20px] self-center" src={Azure} alt="" />
        <img className="w-[142px] h-[85px] self-center" src={GCP} alt="" />
        <img
          className="w-[121px] h-[85px] self-center"
          src={Salesforce}
          alt=""
        />
        <img className="w-[109px] h-[39px] self-center" src={Oracle} alt="" />
        <img className="w-[95px] h-[47px] self-center" src={HPE} alt="" />
      </div>
    </section>
  );
}

export default Hero;
