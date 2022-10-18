import React from 'react';
import Group17 from '../../assets/Group17.png';
import Group26 from '../../assets/Group26.png';
import Group22 from '../../assets/Group22.png';
import ContactImage from '../../assets/Rectangle47.svg';
import ContactImageMobile from '../../assets/rec.png';
import ContactUs from '../../components/ContactMobile';

function Contact() {
  return (
    <>
      <section className="w-full max-w-[1280px] mx-auto py-16 px-4">
        <div className="text-center md:text-start">
          <h2 className="text-[#373737] lg:text-[#03228F] lg:text-3xl text-2xl md:pt-8 font-bold">
            Contact Us
          </h2>
          <p className="text-[#373737] pt-4 md:w-[63%]">
            Interested in transforming your business for optimal efficiency
            through digital approach? Collaborate with us today. Schull
            Technologies is committed to helping as many businesses record
            success in their various industries through quality technological
            approaches.
          </p>
        </div>
        {/* Mobile image */}
        <div className="block pt-8 mx-auto md:hidden">
          <img className="mx-auto" src={ContactImageMobile} alt="schulltech" />
        </div>

        <div className="text-center pt-20 md:hidden">
          <h3 className="text-[#2D47A2] text-lg font-semibold">
            HOW CAN WE HELP YOU OUT?
          </h3>
          <p style={{ color: 'rgba(1, 7, 29, 0.7)' }} className="pt-2">
            Reach out to us in any of our nearest offices.
          </p>
        </div>

        <div className="max-w-[1280px] mx-auto grid md:grid-cols-2 md:pt-16">
          <div className="hidden md:block">
            <img src={ContactImage} alt="" />

            <div className="ml-8 pt-16" style={{ color: 'rgba(0, 0, 0, 0.7)' }}>
              <div className="flex flex-row items-center text-sm md:text-[15px] pt-8">
                <img src={Group17} alt="logo" />
                <div className="pl-2">
                  <p className="text-[#03228F] font-semibold">Email Address</p>
                  <p>admin@schulltech.com</p>
                </div>
              </div>
              <div className="flex flex-row items-center text-sm md:text-[15px] pt-8">
                <img src={Group26} alt="logo" />
                <div className="pl-2">
                  <p className="text-[#03228F] font-semibold">Phone Number</p>
                  <p>+234 (814) 500 0081</p>
                  <p>+234 (810) 185 4429</p>
                </div>
              </div>
              <div className="flex flex-row items-center text-sm md:text-[15px] pt-8">
                <img src={Group22} alt="logo" />
                <div className="pl-2">
                  <p className="text-[#03228F] font-semibold">USA Address</p>
                  <p className="w-[70%]">
                    1738 Elton Road, Suite 130, Silver Spring, MD 20903, USA
                  </p>
                </div>
              </div>
              <div className="flex flex-row items-center text-sm md:text-[15px] pt-8">
                <img src={Group22} alt="logo" />
                <div className="pl-2">
                  <p className="text-[#03228F] font-semibold">
                    Nigeria Address
                  </p>
                  <p className="w-[70%]">
                    2nd Floor, 42 Montgomery Road, Yaba, Lagos, Nigeria.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-xl border border-white py-2 md:py-32  mt-8 ">
            <div className="pl-8 md:pl-16">
              <h3 className="hidden md:block text-[#2D47A2] text-lg lg:text-2xl font-semibold ">
                HOW CAN WE HELP YOU OUT?
              </h3>
              <p
                style={{ color: 'rgba(1, 7, 29, 0.7)' }}
                className="hidden md:block font-semibold text-sm md:text-[16px] pt-2 "
              >
                Reach out to us in any of our nearest offices.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
