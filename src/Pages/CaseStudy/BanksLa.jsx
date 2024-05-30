import React from "react";
import BanksLaScreen from "../../assets/banks-la-screen.svg";
import WebLaunchIcon from "../../assets/Vector1.svg";
import BanksVideo from "../../assets/banksla-homepage-ii.png";
import OverviewImg from "../../assets/banksla-overview-img.png";
import OverviewDesktopImg from "../../assets/banksla-overview-desktop-img.png";
import LinkOutIcon from "../../assets/link-out.svg";
import PaymentImg from "../../assets/Group7202.png";
import BGFrame from "../../assets/Frame.png";
import Phone from "../../assets/MobileWeb.png";
import GoogleBtn from "../../assets/googlePlay.png";
import AppleBtn from "../../assets/appleStore.png";
import ContactUs from "../../components/ContactMobile";
import AppBG from "../../assets/banksla-app-bg.svg";
import Screen from "../../assets/banks-la-screen.svg";
import MobileScreen from "../../assets/banksla-app-screen.png";
import MobileScreenDesktop from "../../assets/banksla-app-screen-desktop.png";
import AppStore from "../../assets/AppleStore-white.svg";
import PlayStore from "../../assets/GooglePlay-white.svg";

function BanksLa() {
  return (
    <>
      <section className="w-full py-16 text-[#373737] overflow-x-hidden">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid md:grid-cols-3">
            <div className="flex flex-col justify-center px-4  md:pl-32 ">
              <h1 className="lg:text-8xl md:text-4xl text-3xl font-bold ">
                Banks.LA
              </h1>
              <p className="text-[#373737] text-lg font-semibold pt-2 ">
                Real Estate
              </p>
            </div>
            <div className="col-span-2">
              <img className="lg:ml-20 " src={BanksLaScreen} alt="shull.io" />
            </div>
          </div>

          <div className="px-[10px] md:flex items-center justify-evenly gap-x-[20px]">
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
                  Banks LA is an online platform that facilitates the booking of
                  luxury apartments for both business and personal use. When
                  utilizing any of the short-let apartments, it gives users the
                  most opulent experience possible.
                </p>
                <img
                  src={OverviewImg}
                  alt=""
                  className="w-[488px] mx-auto md:hidden"
                />
              </div>
              <div className="mt-[60px]">
                <h3 className="text-[24px] md:text-[32px] font-medium md:font-semibold  lg:mb-2">
                  The Challenge
                </h3>
                <p className="">
                  In the past, short let accommodation was used almost
                  exclusively by tourists and visitors. This has changed in the
                  past two years as users increasingly flock to them for self
                  care and staycation options.
                  <br />
                  <br />
                  Banks.la seeks the need of a customized facility management
                  software, an apartment booking mobile application, and web
                  application to give a unique seamless, classy, and luxurious
                  experience to new and existing Banks.LA customers, while using
                  any of the short let apartments.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-black mt-[60px] lg:mt-[197px] py-16">
          <div className="max-w-[900px] px-4 mx-auto">
            <img src={BanksVideo} alt="schull.io" />
          </div>
        </div>

        <div className="">
          <a
            href="https://banksluxuryapartments.com"
            className="w-[180px] mx-auto my-[24px] px-[18px] py-[8px] flex justify-evenly bg-[#03228F] text-white rounded-[8px]"
          >
            Launch Website <img src={LinkOutIcon} alt="open in new tab" />
          </a>
        </div>

        <div className="lg:flex mt-[60px]">
          <div className="px-4 mx-auto mb-[40px]">
            <h1 className="text-[#747171] lg:text-3xl  text-2xl font-bold">
              Targeted Audience
            </h1>
            <p className="pt-4 text-[#747171] md:w-[65%] lg:w-full lg:max-w-[459px]">
              Bank.la connects with luxury apartments investors and high-income
              guests. Whether you are in town for business, leisure or pleasure,
              Banks.LA's short apartments deliver nothing less than an
              unforgettably opulent experience.
            </p>
          </div>
          <div className="px-4 mx-auto">
            <h1 className="text-[#747171] lg:text-3xl  text-2xl font-bold">
              Solution
            </h1>
            <p className="pt-4 text-[#747171] md:w-[65%] lg:w-full lg:max-w-[459px]">
              Banks.LA seeks the need of a customized facility management
              software, an apartment booking mobile application, and web
              application to give a unique seamless, classy, and luxurious
              experience to new and existing users, while using any of the short
              let apartments.
            </p>
          </div>
        </div>

        <div className="bg-[#F8FAFC] max-w-[1280px] mx-auto px-4 py-8 mt-20">
          <div className="max-w-[800px] flex flex-col justify-center  mx-auto pt-8 text-center">
            <h2 className="text-2xl lg:text-4xl font-medium">
              Payment Confirmation Layout
            </h2>
          </div>
          <div className="max-w-[1000px] px-4 mx-auto pt-12">
            <img src={PaymentImg} alt="schull.io" />
          </div>
        </div>

        <div
          className={`bg-[url('${AppBG}')] bg-cover h-[526px] px-[20px] py-[40px] text-white lg:hidden`}
        >
          <h2 className="mb-[24px] text-[32px] font-medium">
            Download Our App
          </h2>
          <p className="font-light max-w-[490px] mb-[20px]">
            Make and track your bookings all in one application. Enjoy a fully
            automated booking experience.
            <br />
            <br />
            Coming soon on the following platforms
          </p>
          <div className="flex items-center md:justify-evenly">
            <div className="">
              <img src={PlayStore} alt="" className="mb-[24px] min-w-[140px]" />
              <img src={AppStore} alt="" className="min-w-[140px]" />
            </div>
            <img src={MobileScreen} alt="" className="" />
          </div>
        </div>

        <div className="hidden lg:flex justify-center max-w-[1448px] mx-auto mt-[100px]">
          <img src={MobileScreenDesktop} alt="" className="" />
          <div className="mt-[73px] px-[73px] py-[84px] bg-[#FFF4F1] h-[437px]">
            <h2 className="text-[48px] font-semibold">Download the App</h2>
            <p className="max-w-[393px] mb-[30px]">
              Make and track your bookings all in one application. Enjoy a fully
              automated booking experience.
              <br />
              <br />
              Coming soon on the following platforms
            </p>
            <div className="flex gap-x-[25px]">
              <img src={AppStore} alt="" />
              <img src={PlayStore} alt="" />
            </div>
          </div>
        </div>

        {/* <div className="bg-[#F8FAFC] max-w-[1280px] mx-auto px-4 py-8 mt-20">
					<div className="max-w-[800px] flex flex-col justify-center  mx-auto pt-8 text-center">
						<h2 className="text-[#F04D22] text-2xl font-bold">
							Payment Confirmation Layout
						</h2>
						<p className="pt-4 text-[#373737]">
							Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam
							nonummy <br />
							nibh euismod tincidunt ut laoreet dolore magna aliquam erat
							volutpat. Ut wisi <br /> enim ad minim veniam, quis nostrud exerci
							tation.
						</p>
					</div>
					<div className="max-w-[1000px] px-4 mx-auto pt-12">
						<img src={PaymentImg} alt="schull.io" />
					</div>
				</div> */}

        {/* Phone section */}
        {/* <div className="w-full max-w-[1280px] mx-auto flex justify-center items-center py-24">
          <div
            style={{
              backgroundImage: `url(${BGFrame})`,
              height: '584px',
              backgroundSize: 'cover',
              backgroundRepeat: 'no-repeat',
              //   width: '449px',
            }}
            className="hidden md:block py-16 md:py-32"
          >
            <img src={Phone} alt="" />
          </div>
          <div className="bg-[#FFF4F1] w-[673px] flex flex-col justify-center">
            <div className="">
              <div className="p-8 flex flex-col justify-center mx-auto py-16">
                <h2 className="font-bold lg:text-4xl text-2xl pt-16">
                  Download our <span className="text-[#F05322]">App</span>
                </h2>
                <div className="text-[#01071DB2] text-sm">
                  <p className="pt-4 ">
                    Make and track your bookings all in one application. <br />{' '}
                    Enjoy a fully automated booking experience.
                  </p>
                  <p className="pt-4">
                    Coming soon on the following platforms.
                  </p>
                </div>

                <div className="flex flex-row gap-7 mt-7 pb-10">
                  <a href="">
                    <img src={GoogleBtn} alt="" />
                  </a>
                  <a href="">
                    <img src={AppleBtn} alt="" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div> */}
      </section>
    </>
  );
}

export default BanksLa;
