import React, { useState } from "react";
import Group17 from "../../assets/Group17.png";
import Group26 from "../../assets/Group26.png";
import Group22 from "../../assets/Group22.png";
import ContactImage from "../../assets/Rectangle47.svg";
import ContactImageMobile from "../../assets/rec.png";
import axios from "axios";
import RevealText from "../../components/anim/RevealText";
import Reveal from "../../components/anim/Reveal";
import RevealImage from "../../components/anim/RevealImage";
import MagneticButton from "../../components/anim/MagneticButton";

const Contact = () => {
  const [person, setPerson] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errorMessage, setErrorMessage] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [sendMessageStatus, setSendMessageStatus] = useState(false);

  const mailingAPI =
    "https://r150n7ncna.execute-api.us-east-1.amazonaws.com/prod/mailing";

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setPerson({ ...person, [name]: value });
  };

  const mailingData = {
    config: {
      fromEmailAddress: "schull.io@schull.io",
      toEmailAddress: "admin@schulltech.com",
    },
    body: {
      subject: "SchullTech Contact Form",
      message: `
      <p><b>Name:</b> ${person.firstName} ${person.lastName}</p>       
      <p><b>Email:</b> ${person.email}</p>       
      <p><b>Phone:</b> ${person.phone}</p>       
      <h4><b>MESSAGE:</b></h4> <p>${person.message}</p>       
      `,
    },
  };

  const handleSumbit = (e) => {
    setErrorMessage(null);
    e.preventDefault();
    if (
      person.firstName === "" ||
      person.lastName === "" ||
      person.phone === "" ||
      person.email === "" ||
      person.message === ""
    ) {
      setErrorMessage("Please fill all fields");
      return;
    }
    setSendMessageStatus(true);
    axios
      .post(mailingAPI, mailingData)
      .then((response) => {
        console.log(response);
        setSuccessMessage(response.data);
        setSendMessageStatus(false);

        setPerson({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          message: "",
        });
      })
      .catch((error) => {
        setSendMessageStatus(false);
        console.error(error);
        if (error) {
          setErrorMessage("Sorry...something went wrong, please try again");
        } else if (
          error.response.status === 401 ||
          error.response.status === 403
        ) {
          setErrorMessage(error.response.data.message);
        } else {
          setErrorMessage("Sorry...something went wrong, please try again");
        }
      });

    console.log(person);
  };

  return (
    <>
      <section className="w-full max-w-[1280px] mx-auto py-16 px-4">
        <div className="text-center md:text-start">
          <RevealText className="text-[#373737] lg:text-[#03228F] lg:text-3xl text-2xl md:pt-8 font-bold">
            Contact Us
          </RevealText>
          <RevealText
            as="p"
            delay={0.15}
            className="text-[#373737] pt-4 md:w-[63%]"
          >
            Interested in transforming your business for optimal efficiency
            through digital approach? Collaborate with us today. Schull
            Technologies is committed to helping as many businesses record
            success in their various industries through quality technological
            approaches.
          </RevealText>
        </div>

        {/* Mobile image */}
        <div className="block pt-8 mx-auto md:hidden">
          <RevealImage
            className="w-fit mx-auto"
            src={ContactImageMobile}
            alt="schulltech"
          />
        </div>

        <div className="max-w-[1280px] mx-auto md:pt-16">
          <div className="hidden md:block">
            <RevealImage
              src={ContactImage}
              imgClassName="w-full h-[420px] lg:h-[540px] object-cover object-[center_45%]"
            />
          </div>

          <div className="flex flex-col-reverse md:grid md:grid-cols-3">
            <div className="ml-4 pt-16" style={{ color: "rgba(0, 0, 0, 0.7)" }}>
              <Reveal stagger={0.12} y={30}>
                <div className="flex flex-row items-center text-sm md:text-[15px] py-2">
                  <img src={Group17} alt="logo" />
                  <div className="pl-2">
                    <p className="text-[#03228F] font-semibold">
                      Email Address
                    </p>
                    <a
                      className="transition-colors hover:text-accent"
                      href="mailto:admin@schulltech.com"
                    >
                      admin@schulltech.com
                    </a>
                  </div>
                </div>
                <div className="flex flex-row items-center text-sm md:text-[15px] pt-8">
                  <img src={Group26} alt="logo" />
                  <div className="pl-2">
                    <p className="text-[#03228F] font-semibold">Phone Number</p>
                    <a
                      className="transition-colors hover:text-accent"
                      href="tel:+23490135009192"
                    >
                      +23490135009192
                    </a>
                  </div>
                </div>
                <div className="flex flex-row items-center text-sm md:text-[15px] pt-8">
                  <img src={Group22} alt="logo" />
                  <div className="pl-2">
                    <p className="text-[#03228F] font-semibold">USA Address</p>
                    <p className="w-[65%]">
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
                    <p className="w-[60%]">
                      2nd Floor, 42 Montgomery Road, Yaba, Lagos, Nigeria.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal
              y={100}
              delay={0.2}
              className="text-sm col-span-2 bg-white rounded-xl md:rounded-md border border-white p-8 mt-8 md:p-16 md:relative top-[-270px] shadow-[0_30px_60px_-20px_rgba(3,34,143,0.25)]"
            >
              <Reveal
                as="form"
                stagger={0.08}
                y={30}
                delay={0.45}
                className="flex flex-col space-y-8 mx-auto"
              >
                <div className="space-y-8 md:flex md:space-x-6 md:space-y-0">
                  <div className="md:w-1/2">
                    <label htmlFor="firstName">First Name</label>
                    <input
                      className="mt-1 border border-gray-200 py-2 px-4 w-full rounded-lg focus:outline-none transition duration-300 focus:border-accent focus:ring-4 focus:ring-accent/10"
                      type="text"
                      required
                      id="firstName"
                      name="firstName"
                      value={person.firstName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="md:w-1/2">
                    <label htmlFor="lastName">Last Name</label>
                    <input
                      className="mt-1 border border-gray-200 py-2 px-4 w-full rounded-lg focus:outline-none transition duration-300 focus:border-accent focus:ring-4 focus:ring-accent/10"
                      type="text"
                      required
                      id="lastName"
                      name="lastName"
                      value={person.lastName}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="space-y-8 md:flex md:space-x-6 md:space-y-0">
                  <div className="md:w-1/2">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      className="mt-1 border border-gray-200 py-2 px-4 w-full rounded-lg focus:outline-none transition duration-300 focus:border-accent focus:ring-4 focus:ring-accent/10"
                      type="text"
                      id="phone"
                      name="phone"
                      value={person.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="md:w-1/2">
                    <label htmlFor="email">Email Address</label>
                    <input
                      className="mt-1 border border-gray-200 py-2 px-4 w-full rounded-lg focus:outline-none transition duration-300 focus:border-accent focus:ring-4 focus:ring-accent/10"
                      type="email"
                      required
                      id="email"
                      name="email"
                      value={person.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message">Message</label>
                  <textarea
                    className="mt-1 border border-gray-200 py-2 px-4 w-full rounded-lg focus:outline-none transition duration-300 focus:border-accent focus:ring-4 focus:ring-accent/10"
                    cols="30"
                    rows="10"
                    required
                    name="message"
                    id="message"
                    value={person.message}
                    onChange={handleChange}
                  ></textarea>
                </div>

                {errorMessage ? (
                  <p className="self-end font-light text-right text-xs mt-[8px] text-red-600 ">
                    {errorMessage}
                  </p>
                ) : (
                  <p className="self-end font-light text-right text-xs mt-[8px] text-green-600 ">
                    {successMessage}
                  </p>
                )}

                <MagneticButton className="w-fit">
                  <button
                    onClick={handleSumbit}
                    className="group text-white bg-[#03228F] hover:bg-[#021a6d] transition-colors w-[170px] rounded-md text-sm  my-4  md:mx-0 py-3 "
                    type="submit"
                  >
                    {sendMessageStatus ? (
                      <div
                        className="spinner-border animate-spin inline-block w-4 h-4 border-2 rounded-full mr-1"
                        role="status"
                      >
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    ) : null}
                    Send Message
                    <span className="inline-block ml-2 transition-transform duration-300 group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </button>
                </MagneticButton>
              </Reveal>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
