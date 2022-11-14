import React from 'react';
import BanksLaScreen from '../../assets/banks-la-screen.svg';
import WebLaunchIcon from '../../assets/Vector1.svg';
import BanksVideo from '../../assets/Group7200.png';
import PaymentImg from '../../assets/Group7202.png';
import BGFrame from '../../assets/Frame.png';
import Phone from '../../assets/MobileWeb.png';
import GoogleBtn from '../../assets/googlePlay.png';
import AppleBtn from '../../assets/appleStore.png';
import ContactUs from '../../components/ContactMobile';

function BanksLa() {
  return (
    <>
      <section className="w-full py-16 ">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid md:grid-cols-3">
            <div className="flex flex-col justify-center px-4  md:pl-32 ">
              <h1 className="text-[#F04D22] md:text-4xl text-3xl font-bold ">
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

          <div className="py-24 grid md:grid-cols-3 px-4">
            <div className="flex flex-col justify-center">
              <h1 className="text-[#373737] lg:text-3xl  text-2xl font-bold">
                The Challenge
              </h1>
            </div>
            <div className="col-span-2 text-[#373737] pt-4">
              <p>
                Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed
                diam nonummy nibh euismod tincidunt ut laoreet dolore magna
                aliquam erat volutpat. Ut wisi enim ad minim veniam, quis
                nostrud exerci tation ullamcorper suscipit lobortis nisl ut
                aliquip ex ea commodo consequat. Duis autem vel eum iriure dolor
                in hendrerit in vulputate velit esse molestie consequat, vel
                illum dolore eu feugiat nulla facilisis at vero eros et accumsan
                et iusto odio dignissim qui blandit praesent luptatum zzril
                delenit augue duis dolore te feugait nulla facilisi.
              </p>
              <br />
              <p>
                Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed
                diam nonummy nibh euismod tincidunt ut laoreet dolore magna
                aliquam erat volutpat. Ut wisi enim ad minim veniam, quis
                nostrud exerci tation ullamcorper suscipit lobortis nisl ut
                aliquip ex ea commodo consequat. Duis autem vel eum iriure dolor
                in hendrerit in vulputate velit esse molestie consequat, vel
                illum dolore eu feugiat nulla facilisis at vero eros et accumsan
                et iusto odio dignissim qui blandit praesent luptatum zzril
                delenit augue duis dolore te feugait nulla facilisi. Lorem ipsum
                dolor sit amet, consectetuer adipiscing elit, sed diam nonummy
                nibh euismod tincidunt ut laoreet dolore magna aliquam erat
                volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci
                tation ullamcorper suscipit lobortis nisl ut aliquip ex ea
                commodo consequat. Duis autem vel eum iriure dolor in hendrerit
                in vulputate velit esse molestie consequat, vel illum dolore eu
                feugiat nulla facilisis at vero eros et accumsan et iusto odio
                dignissim qui blandit praesent luptatum zzril delenit augue duis
                dolore te feugait nulla facilisi.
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

        <div className="bg-[#F04D22] py-16">
          <div className="max-w-[900px] px-4 mx-auto">
            <img src={BanksVideo} alt="schull.io" />
          </div>
        </div>

        <div className="bg-[#F8FAFC] max-w-[1280px] mx-auto px-4 py-8 mt-20">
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
        </div>

        {/* Phone section */}
        <div className="w-full max-w-[1280px] mx-auto flex justify-center items-center py-24">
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
          {/* download section */}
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
        </div>

        <ContactUs />
      </section>
    </>
  );
}

export default BanksLa;
