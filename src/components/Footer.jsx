import React from "react";
import { FaLinkedin, FaInstagram, FaTwitter } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import Logo from "../assets/SchulltechLogo.png";

function Footer() {
  return (
    <>
      <section
        style={{ backgroundColor: "rgba(205, 211, 233, 0.5)" }}
        className="w-full px-4"
      >
        <div className="text-[#595959] max-w-[1280px] mx-auto flex lg:flex-row flex-col justify-between lg:gap-8 gap-[50px] py-16">
          <div className="lg:pt-16">
            <NavLink to={"/"}>
              <img src={Logo} alt="schulltech" />
            </NavLink>
            <div className="pt-4 flex space-x-8">
              <a
                href="https://www.linkedin.com/company/schull-technologies-group/"
                target="_blank"
              >
                <FaLinkedin size={30} />
              </a>
              <a href="https://www.instagram.com/schulltech_/" target="_blank">
                <FaInstagram size={30} />
              </a>
              <a href="https://twitter.com/Schull_Tech" target="_blank">
                <FaTwitter size={30} />
              </a>
            </div>
          </div>

          <div className="flex lg:flex-row flex-col lg:gap-[150px] gap-[40px] lg:pt-16">
            <div className="">
              <h6 className="text-lg font-bold">Company</h6>
              <ul className="pt-4">
                <li className="py-2 text-sm">
                  <NavLink to={"/about"}>About Us</NavLink>
                </li>
                <li className="py-2 text-sm">
                  <NavLink to={"/services"}>Services</NavLink>
                </li>
                <li className="py-2 text-sm">
                  <NavLink to={"/projects"}>Projects</NavLink>
                </li>
                {/* <li className="py-2 text-sm">
                <NavLink to={'/career'}>Career</NavLink>
              </li> */}
              </ul>
            </div>

            <div className="">
              <h6 className="text-lg font-bold">IT Services</h6>
              <ul className="pt-4">
                <li className="py-2 text-sm">
                  <NavLink to={"/cloud-computing"}>Cloud Computing</NavLink>
                </li>
                <li className="py-2 text-sm">
                  <NavLink to={"/software-development"}>
                    Software Development
                  </NavLink>
                </li>
                <li className="py-2 text-sm">
                  <NavLink to={"/agile-transformation"}>
                    Agile Transformation
                  </NavLink>
                </li>

                <li className="py-2 text-sm">
                  <NavLink to={"/data-analytics"}>Big Data & Analytics</NavLink>
                </li>
              </ul>
            </div>
            <div>
              <h6 className="text-lg font-bold">Connect</h6>
              <ul className="pt-4">
                <li className="py-2 text-sm ">
                  6th Floor, Mulliner Towers <br />
                  39 Alfred Rewane Road,
                  <br /> Ikoyi, Lagos.
                </li>
                <li className="py-2 text-sm">
                  <a href="tel:+2348145000081">+234 (814) 500 0081</a>
                </li>
                <li className="py-2 text-sm">
                  <a href="mailto:admin@schulltech.com">admin@schulltech.com</a>
                </li>
                <li className="py-2 text-sm">Opening Hour: 9:00am - 5:00pm</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Footer;
