import React from 'react';
import { FaLinkedin, FaInstagram, FaTwitter } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';
import Logo from '../assets/SchulltechLogo.png';

function Footer() {
  return (
    <>
      <section
        style={{ backgroundColor: 'rgba(205, 211, 233, 0.5)' }}
        className="w-full px-4"
      >
        <div className="text-[#595959] max-w-[1280px] mx-auto grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-8 py-16 ">
          <div className="lg:pt-16">
            <img src={Logo} alt="schulltech" />
            <p className=" text-sm mt-4 pt-2">
              We pride ourselves in being the digital business transformation
              partner of choice, utilizing human-centered design and
              customer-focused approach to bring about the disruptive power of
              technology that will help our partners improve their operational
              effectiveness through digital transformation.
            </p>
          </div>
          <div className="lg:pt-16 lg:pl-20">
            <h6 className="text-lg font-bold">IT Service</h6>
            <ul className="pt-4">
              <li className="py-2 text-sm">
                <NavLink to={'/cloud-migration'}>Cloud Computing</NavLink>
              </li>
              <li className="py-2 text-sm">
                <NavLink to={'/software-development'}>
                  Software Development
                </NavLink>
              </li>
              <li className="py-2 text-sm">
                <NavLink to={'/agile-transformation'}>
                  Agile Transformation
                </NavLink>
              </li>
              <li className="py-2 text-sm">Data Intelligence & Engineering</li>
              <li className="py-2 text-sm">Blockchain Technologies</li>
              <li className="py-2 text-sm">Cybersecurity</li>
            </ul>
          </div>
          <div className="lg:pt-16 lg:pl-20">
            <h6 className="text-lg font-bold">Company</h6>
            <ul className="pt-4">
              <li className="py-2 text-sm">
                <NavLink to={'/about'}>About</NavLink>
              </li>
              <li className="py-2 text-sm">
                <NavLink to={'/services'}>Services</NavLink>
              </li>
              {/* <li className="py-2 text-sm">
                <NavLink to={'/career'}>Career</NavLink>
              </li> */}
            </ul>
          </div>
          <div>
            <h6 className="lg:pt-16 text-lg font-bold">Connect</h6>
            <ul className="pt-4">
              <li className="py-2 text-sm ">
                2nd Floor, 42 Montegomery <br />
                Road, Yaba, Lagos, Nigeria
              </li>
              <li className="py-2 text-sm">+234 (814) 500 0081</li>
              <li className="py-2 text-sm">admin@schulltech.com</li>
              <li className="py-2 text-sm">Opening Hour: 9:00am - 5:00pm</li>
            </ul>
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
        </div>
      </section>
    </>
  );
}

export default Footer;
