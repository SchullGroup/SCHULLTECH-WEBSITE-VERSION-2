import React from 'react';
import CloudPaddieScreen from '../../assets/cloud-paddie-screen.svg';
import WebLaunchIcon from '../../assets/Vector1.svg';
import CloudVideo from '../../assets/Group7198.png';
import ContactUs from '../../components/ContactMobile';

function CloudPaddie() {
  return (
    <>
      <section className="w-full py-16 ">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid md:grid-cols-3">
            <div className="flex flex-col justify-center px-4  md:pl-32 ">
              <h1 className="text-[#6698FF] md:text-4xl text-3xl font-bold ">
                Cloud Paddie
              </h1>
              <p className="text-[#373737] text-lg font-semibold pt-2 ">
                Cloud Community
              </p>
            </div>
            <div className="col-span-2">
              <img
                className="lg:ml-20 "
                src={CloudPaddieScreen}
                alt="shull.io"
              />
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

        <div className="bg-[#6698FF] py-16">
          <div className="max-w-[900px] px-4 mx-auto">
            <img src={CloudVideo} alt="schull.io" />
          </div>
        </div>

        <div className="max-w-[1280px] px-4 mx-auto py-24">
          <h1 className="text-[#747171] lg:text-3xl  text-2xl font-bold">
            Targeted Audience
          </h1>
          <p className="pt-4 text-[#747171] md:w-[65%]">
            Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam
            nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat
            volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation
            ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo
            consequat. Duis autem vel eum iriure dolor in hendrerit in vulputate
            velit esse molestie consequat, vel illum dolore eu feugiat nulla
            facilisis at vero eros et accumsan et iusto odio dignissim qui
            blandit praesent luptatum zzril delenit augue duis dolore te feugait
            nulla facilisi.
          </p>
        </div>
        <ContactUs />
      </section>
    </>
  );
}

export default CloudPaddie;
