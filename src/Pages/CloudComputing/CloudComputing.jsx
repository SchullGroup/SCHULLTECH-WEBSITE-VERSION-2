import React from "react";
import rectangle72 from "../../assets/Rectangle72.png";
import Rectangle58 from "../../assets/Rectangle58.svg";
import BookConsultation from "../../components/BookConsultation";
import ERP from "../Home/ERP";

function CloudComputing() {
  return (
    <>
      <section className="py-8">
        <div
          className="hidden sm:block"
          style={{
            backgroundImage: `url(${rectangle72})`,
            height: "450px",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            width: "100%",
          }}
        ></div>

        <div className="sm:hidden mx-auto">
          <img className="mx-auto" src={Rectangle58} alt="schulltech" />
        </div>

        <div className="w-full max-w-[1280px] mx-auto py-16 px-4">
          <h2 className="md:text-center text-[#03228F] font-bold lg:text-3xl text-2xl md:pt-8">
            Cloud Computing
          </h2>
          <p className="text-[#373737] pt-4">
            Nothing seems as daunting as bringing applications to market. With
            our help, you can do this with ease and minimal risk. We promise you
            consistent, secure deployments using automation and self-service.
            Enjoy increased freedom and the maximum return on investment through
            our use of the cloud. A local server could never compete.
            <br />
            <br />
            And if you desperately need additional bandwidth? Switching to a
            cloud-based service is usually less costly and complex than
            upgrading your current IT infrastructure. A few perks of our cloud
            services include:
            <div className="max-w-[1000px] grid grid-cols-2 pt-8 px-6 md:px-16">
              <div>
                <ul className="list-disc">
                  <li>Storage</li>
                  <li>Networking</li>
                  <li>Natural language processing</li>
                </ul>
              </div>

              <div className="pl-6 md:pl-0">
                <ul className="list-disc">
                  <li>Storage</li>
                  <li>Networking</li>
                  <li>Natural language processing</li>
                </ul>
              </div>
            </div>
          </p>
        </div>
        <ERP />
        <div>
          <BookConsultation />
        </div>
      </section>
    </>
  );
}

export default CloudComputing;
