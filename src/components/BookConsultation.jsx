import React from 'react';
import BookImage from '../assets/BookImg.png';
import { Link } from 'react-router-dom';

function BookConsultation() {
  return (
    <>
      <section className="md:my-32 my-4 mb-8">
        <div className="bg-[#172451] w-full ">
          <div className="mx-auto px-4 grid md:grid-cols-2">
            <div className="flex flex-col justify-center text-white md:pl-8">
              <h2 className="font-bold lg:text-3xl text-2xl pt-8">
                Book a Consultation
              </h2>
              <p className="pt-4 md:w-[85%]">
                You will receive an email with appointment details after
                completing your booking, and you may be asked to complete a
                brief questionnaire. Schedule an appointment with one of our
                knowledgeable professionals for accurate, friendly, and candid
                technology solutions.
              </p>
              <Link to={'/contact'}>
                <button className="text-[#172451] bg-white w-[140px] font-semibold rounded-md text-sm  my-6  md:mx-0 py-3 ">
                  Book Now
                </button>
              </Link>
            </div>
            <div className="hidden lg:block lg:ml-20 ">
              <img src={BookImage} alt="schulltech" />
            </div>
          </div>
        </div>

        <img className="mx-auto md:hidden" src={BookImage} />
      </section>
    </>
  );
}

export default BookConsultation;
